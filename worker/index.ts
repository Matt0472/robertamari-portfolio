/**
 * Worker for Roberta Mari's site.
 * - Every page is a static file in dist/, served through the ASSETS binding.
 * - POST /api/contatto receives the contact form and forwards it by email to Roberta, the one
 *   verified recipient of the send_email binding "EMAIL" (wrangler.jsonc).
 */
// Shared with the form: both sides accept the same addresses and agree on the answer's shape.
import { EMAIL_RE, type ContactResult } from '../src/lib/contact';

interface Env {
  ASSETS: Fetcher;
  EMAIL?: SendEmail;
  MAIL_FROM?: string;
  MAIL_TO?: string;
  TURNSTILE_SECRET?: string;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname.replace(/\/$/, '') === '/api/contatto') {
      if (request.method !== 'POST') {
        return new Response('Method not allowed', { status: 405, headers: { Allow: 'POST' } });
      }
      return handleContact(request, env);
    }
    return env.ASSETS.fetch(request);
  },
} satisfies ExportedHandler<Env>;

const NOT_CONFIGURED: ContactResult = {
  ok: false,
  error: 'not_configured',
  message: "L'invio dal sito non è ancora attivo. Scrivimi direttamente via email.",
};
// Cloudflare's answers when the account is not ready to send: the domain is not enabled for
// sending, or the recipient is not a verified address.
const NOT_READY = new Set(['E_SENDER_DOMAIN_NOT_AVAILABLE', 'E_RECIPIENT_PLAN_RESTRICTED', 'E_RECIPIENT_NOT_ALLOWED']);

async function handleContact(request: Request, env: Env): Promise<Response> {
  const wantsJson = (request.headers.get('accept') ?? '').includes('application/json');
  const result = await processForm(request, env);
  if (wantsJson) {
    const status = result.ok
      ? 200
      : result.error === 'not_configured'
        ? 503
        : result.error === 'send'
          ? 502
          : 400;
    return Response.json(result, { status });
  }
  // Without JavaScript the form posts natively: answer with a page instead of JSON.
  const target = result.ok ? '/grazie/' : '/invio-non-riuscito/';
  return Response.redirect(new URL(target, request.url).toString(), 303);
}

async function processForm(request: Request, env: Env): Promise<ContactResult> {
  let data: FormData;
  try {
    data = await request.formData();
  } catch {
    return { ok: false, error: 'request', message: 'Richiesta non valida.' };
  }

  const field = (name: string, max = 500) => String(data.get(name) ?? '').trim().slice(0, max);
  // Single-line fields: no line breaks or control characters, so the name is safe in the subject
  // and the Reply-To, and a direct POST cannot fake extra lines in the body.
  const line = (name: string, max: number) => field(name, max).replace(/[\s\p{Cc}]+/gu, ' ').trim();

  // Honeypot: a bot that fills it gets a fake success, so it learns nothing.
  if (field('website')) return { ok: true };

  const name = line('name', 120);
  const email = field('email', 200);
  const message = field('message', 5000);

  if (!name || !EMAIL_RE.test(email) || !message) {
    return { ok: false, error: 'fields', message: 'Controlla nome, email e messaggio.' };
  }
  if (field('privacy') !== 'yes') {
    return { ok: false, error: 'privacy', message: 'Serve il consenso al trattamento dei dati.' };
  }

  if (env.TURNSTILE_SECRET) {
    const valid = await verifyTurnstile(
      field('cf-turnstile-response', 2048),
      env.TURNSTILE_SECRET,
      request.headers.get('CF-Connecting-IP'),
    );
    if (!valid) {
      return { ok: false, error: 'verification', message: 'Verifica anti-spam non riuscita. Riprova.' };
    }
  }

  if (!env.EMAIL || !env.MAIL_FROM || !env.MAIL_TO) return NOT_CONFIGURED;

  const rows = [
    ['Nome', name],
    ['Email', email],
    ['Scuola o ente', line('organization', 200)],
    ['Interessata/o a', line('interest', 120)],
  ].filter(([, value]) => value);

  const text = [
    'Nuova richiesta dal sito',
    '',
    ...rows.map(([key, value]) => `${key}: ${value}`),
    '',
    'Messaggio:',
    message,
    '',
    '—',
    'Per rispondere basta premere "Rispondi".',
  ].join('\n');

  // Cloudflare builds the MIME message. The visitor's address is the reply address: EMAIL_RE has
  // already rejected whitespace, control characters and angle brackets in it.
  try {
    await env.EMAIL.send({
      from: { name: 'Sito Roberta Mari', email: env.MAIL_FROM },
      to: env.MAIL_TO,
      replyTo: { name, email },
      subject: `Richiesta dal sito – ${name}`,
      text,
    });
    return { ok: true };
  } catch (e) {
    const code = (e as { code?: string }).code;
    console.error('Email sending failed', code, e);
    // Sending not enabled for the domain, or the recipient not verified yet: retrying cannot help.
    if (code && NOT_READY.has(code)) return NOT_CONFIGURED;
    return { ok: false, error: 'send', message: 'Invio non riuscito. Riprova o scrivimi via email.' };
  }
}

async function verifyTurnstile(token: string, secret: string, ip: string | null): Promise<boolean> {
  if (!token) return false;
  const body = new FormData();
  body.append('secret', secret);
  body.append('response', token);
  if (ip) body.append('remoteip', ip);
  try {
    const response = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body });
    const json = (await response.json()) as { success?: boolean };
    return json.success === true;
  } catch {
    return false;
  }
}
