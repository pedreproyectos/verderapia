import { writeFileSync } from 'node:fs';

// Genera el archivo de secretos que necesita `cf deploy --secrets-file`
// a partir de las variables de entorno del build (Workers Builds).
// cf reemplaza los secretos del Worker en cada deploy: si falta alguno,
// se elimina del Worker.

const KEYS = [
  'KEYSTATIC_GITHUB_CLIENT_ID',
  'KEYSTATIC_GITHUB_CLIENT_SECRET',
  'KEYSTATIC_SECRET',
  'ADMIN_TOKEN',
  'RESEND_API_KEY',
  'FLOW_API_KEY',
  'FLOW_SECRET',
];

const out = {};
const missing = [];
for (const key of KEYS) {
  if (process.env[key]) out[key] = process.env[key];
  else missing.push(key);
}

if (missing.length > 0) {
  console.error(`[secrets] Faltan variables de entorno: ${missing.join(', ')}`);
  process.exit(1);
}

const path = process.argv[2] || '/tmp/verderapia-secrets.json';
writeFileSync(path, JSON.stringify(out), { mode: 0o600 });
console.log(`[secrets] ${Object.keys(out).length} secretos escritos en ${path}`);
