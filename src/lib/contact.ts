/*
 * What the contact form and the worker (worker/index.ts) must agree on: which addresses pass, and
 * the shape of the answer the form reads.
 */

/**
 * A plausible email address, checked the same way in the form and in the worker.
 * No whitespace (so no CR/LF), no control characters and no angle brackets can pass: the worker
 * relies on this to put the address in the Reply-To header.
 */
export const EMAIL_RE = /^[^\s\p{Cc}@<>()[\]\\,;:"]+@[^\s\p{Cc}@<>()[\]\\,;:"]+\.[^\s\p{Cc}@<>()[\]\\,;:"]{2,}$/u;

export type ContactError = 'request' | 'fields' | 'privacy' | 'verification' | 'not_configured' | 'send';

// The message is shown to the visitor as it is, so the worker writes it in Italian.
export type ContactResult = { ok: true } | { ok: false; error: ContactError; message: string };
