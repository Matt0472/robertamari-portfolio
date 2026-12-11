// Colouring version of a book character for the free exercise sheets, made by the Gemini image API
// from the character's real plate in the book: the only AI use the canon allows (MEDIA-10).
//   node scripts/generate-colouring-page.mjs --name stellafiore --from materiali/risorse/esercizi/img/tavole/stellafiore-p19.png
//   flags: --draft (cheaper model), --model <id>, --ratio 3:4, --size 2K
// Needs GOOGLE_AI_STUDIO_ROBERTMARI_PORTFOLIO_PROJECT in .env and billing on the Google project.
// Output goes to materiali/immagini-ai (git-ignored); every image is approved before use (MEDIA-04).

import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { extname, relative, resolve } from 'node:path';
import { parseArgs, parseEnv } from 'node:util';

const PROJECT = resolve(import.meta.dirname, '..');
const OUTPUT_DIR = resolve(PROJECT, 'materiali/immagini-ai');
const KEY_NAME = 'GOOGLE_AI_STUDIO_ROBERTMARI_PORTFOLIO_PROJECT';
const MIME_TYPES = {
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
};

// Colour words and "a page" both backfire: the model fills shapes with the colour it is told
// about, and draws a photographed paper page when asked for one.
const PROMPT =
  "This is a character from a children's picture book. Redraw the SAME character as clean digital line " +
  'art for a colouring sheet, ages 3 to 10, on a flat pure white canvas (not a photograph or scan of a ' +
  'paper page). Keep exactly the same species, character design, pose, proportions, expression, facial ' +
  'features and the object it holds, so that a child recognises the very same character at a glance, and ' +
  'show only what the plate shows. Bold, smooth, uniform black outlines, every shape closed so it can be ' +
  'coloured, large simple areas; only the outline and a few essential inner lines, no fur texture. Leave ' +
  'out the scenery and the light effects. Absolutely avoid: colour, grey fills, shading, gradients, ' +
  'hatching, stippling, sketchy or broken lines, background, ground, frame, text, logos, watermarks, ' +
  'extra characters, distorted anatomy.';

function fail(message) {
  console.error(`Error: ${message}`);
  process.exit(1);
}

try {
  const { values: options } = parseArgs({
    strict: true,
    options: {
      name: { type: 'string' },
      from: { type: 'string' },
      draft: { type: 'boolean', default: false },
      model: { type: 'string' },
      ratio: { type: 'string', default: '3:4' },
      size: { type: 'string' },
    },
  });

  if (!options.name || !options.from) fail('--name and --from (the book plate to start from) are required');
  if (!/^[a-z0-9-]+$/.test(options.name)) fail('--name takes lowercase letters, digits and hyphens only');
  const mimeType = MIME_TYPES[extname(options.from).toLowerCase()];
  if (!mimeType) fail('--from must be a PNG, JPEG or WebP image');

  // Each run is paid: never overwrite an image that may already have been approved
  const taken = ['png', 'jpeg', 'jpg', 'webp']
    .map((ext) => resolve(OUTPUT_DIR, `${options.name}.${ext}`))
    .find(existsSync);
  if (taken) fail(`${relative(PROJECT, taken)} already exists: choose another --name`);

  const env = parseEnv(readFileSync(resolve(PROJECT, '.env'), 'utf8'));
  const apiKey = env[KEY_NAME]?.trim();
  if (!apiKey) fail(`${KEY_NAME} is missing or empty in .env`);

  const model = options.model ?? (options.draft ? 'gemini-2.5-flash-image' : 'gemini-3-pro-image');
  const plate = readFileSync(resolve(PROJECT, options.from));
  const requestBody = {
    contents: [
      {
        parts: [{ inlineData: { mimeType, data: plate.toString('base64') } }, { text: PROMPT }],
      },
    ],
    generationConfig: {
      responseModalities: ['IMAGE'],
      imageConfig: {
        aspectRatio: options.ratio,
        ...(options.size ? { imageSize: options.size } : {}),
      },
    },
  };

  const startedAt = Date.now();
  // The key travels in a header, never in the URL, which Node prints when debugging fetch
  const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
    body: JSON.stringify(requestBody),
  });
  const seconds = ((Date.now() - startedAt) / 1000).toFixed(1);
  if (!response.ok) {
    fail(`HTTP ${response.status}: ${(await response.text()).replaceAll(apiKey, '***').slice(0, 400)}`);
  }

  const result = await response.json();
  const candidate = result.candidates?.[0];
  const image = candidate?.content?.parts?.find((part) => part.inlineData?.data);
  if (!image) {
    const reply = candidate?.content?.parts?.find((part) => part.text)?.text;
    const reason = result.promptFeedback?.blockReason ?? candidate?.finishReason ?? 'unknown';
    fail(`no image in the response (reason: ${reason})${reply ? `: ${reply.slice(0, 300)}` : ''}`);
  }

  const extension = image.inlineData.mimeType?.split('/')[1] ?? 'png';
  const outputPath = resolve(OUTPUT_DIR, `${options.name}.${extension}`);
  const bytes = Buffer.from(image.inlineData.data, 'base64');
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(outputPath, bytes);
  console.log(
    `OK: ${relative(PROJECT, outputPath)} (${model}, ${options.ratio}, ${seconds}s, ${Math.round(bytes.length / 1024)} KB)`,
  );
} catch (error) {
  fail(error.message);
}
