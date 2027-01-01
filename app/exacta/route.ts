import { readFile, readdir } from 'fs/promises';
import path from 'path';
import { gunzipSync } from 'zlib';
export const runtime = 'nodejs';
export const dynamic = 'force-static';
export async function GET() {
  const dir = path.join(process.cwd(), 'public', 'qh-optimized');
  const files = (await readdir(dir)).filter(f => f.startsWith('part-')).sort();
  let b64 = '';
  for (const f of files) b64 += await readFile(path.join(dir, f), 'utf8');
  let html = gunzipSync(Buffer.from(b64.trim(), 'base64')).toString('utf8')
    .replaceAll('/qh-img/b32b78e9', '/qh-img/b32b78e9?v=2')
    // Canonical único sin www, igual que sitemap y resto de rutas.
    .replaceAll('https://www.quantum-holistic.com', 'https://quantum-holistic.com');
  // Un solo H1 (el hero); los titulares de sección pasan a H2 con su mismo aspecto.
  let openH1 = false;
  let closeH1 = false;
  html = html.replace(/<(\/?)h1(?=[\s>])/gi, (_m, slash: string) => {
    if (!slash && !openH1) { openH1 = true; return '<h1'; }
    if (slash && !closeH1) { closeH1 = true; return '</h1'; }
    return `<${slash}h2`;
  });
  html = html.replace('</head>', '<style>.view-head h2{font-size:clamp(40px,5.6vw,58px);max-width:640px;margin-bottom:0}.view-head h2 em{font-style:italic;color:var(--terra)}html[data-theme="night"] .view-head h2 em{color:var(--gold)}</style></head>');
  return new Response(html, { headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'public, max-age=3600, stale-while-revalidate=86400' } });
}
