import fs from 'node:fs';
import path from 'node:path';

const first = (...keys) => keys.map((key) => process.env[key]).find(Boolean);

const urls = {
  weather: first('WEATHER_API_URL'),
  speakbetter: first('SPEAKBETTER_API_URL'),
  tinyllm: first('TINYLLM_API_URL'),
  paymentOcr: first('OCR_API_URL'),
};

const missing = Object.entries(urls)
  .filter(([, value]) => !value)
  .map(([key]) => key);

if (missing.length > 0) {
  const message = `Missing Netlify env vars: ${missing.join(', ')} (expected WEATHER_API_URL, SPEAKBETTER_API_URL, TINYLLM_API_URL, and OCR_API_URL)`;
  if (process.env.NETLIFY) {
    console.error(`[redirects] ${message}`);
    process.exit(1);
  }
  console.warn(`[redirects] ${message}; skipping _redirects generation.`);
  process.exit(0);
}

const base = (value) => value.replace(/\/+$/, '');

const rules = [
  ['/api/weather/', `${base(urls.weather)}/`, '200'],
  ['/api/weather/*', `${base(urls.weather)}/:splat`, '200'],
  ['/api/speakbetter/', `${base(urls.speakbetter)}/`, '200'],
  ['/api/speakbetter/*', `${base(urls.speakbetter)}/:splat`, '200'],
  ['/api/tinyllm/', `${base(urls.tinyllm)}/`, '200'],
  ['/api/tinyllm/*', `${base(urls.tinyllm)}/:splat`, '200'],
  ['/api/payment-ocr/*', `${base(urls.paymentOcr)}/:splat`, '200'],
  ['/*', '/index.html', '200'],
];

fs.mkdirSync(path.resolve('dist'), { recursive: true });
fs.writeFileSync(
  path.resolve('dist/_redirects'),
  `${rules.map(([from, to, status]) => `${from} ${to} ${status}`).join('\n')}\n`,
);
console.log('[redirects] wrote dist/_redirects');