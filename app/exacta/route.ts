import { readFile } from 'fs/promises';
import path from 'path';
import { gunzipSync } from 'zlib';
export const runtime = 'nodejs';
export const dynamic = 'force-static';
export async function GET() {
  const b64 = await readFile(path.join(process.cwd(), 'public', 'quantum-exacta.html.gz.b64'), 'utf8');
  const html = gunzipSync(Buffer.from(b64.trim(), 'base64')).toString('utf8');
  return new Response(html, { headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'public, max-age=3600' } });
}
