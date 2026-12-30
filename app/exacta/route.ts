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
  const html = gunzipSync(Buffer.from(b64.trim(), 'base64')).toString('utf8')
    .replaceAll('/qh-img/b32b78e9', '/qh-img/b32b78e9?v=2');
  return new Response(html, { headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'public, max-age=3600, stale-while-revalidate=86400' } });
}
