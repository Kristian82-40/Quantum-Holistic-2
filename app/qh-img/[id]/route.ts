import { readFile } from 'fs/promises';
import path from 'path';
export const runtime = 'nodejs';
export const dynamic = 'force-static';
const IDS = ['b32b78e9','b3e25351','d24134b1','40cf14a7','80d9f7d0','1d2e269d','15a80096','baf1776e','d2008467'];
const WEBP_IDS = ['alambique-acuarela','ia-cultius-acuarela'];
export function generateStaticParams() { return [...IDS, ...WEBP_IDS].map(id => ({ id })); }
export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const isWebp = WEBP_IDS.includes(id);
  if (!isWebp && !IDS.includes(id)) return new Response('Not found', { status: 404 });
  const b64 = await readFile(path.join(process.cwd(), 'public', 'qh-img', `${id}.b64`), 'utf8');
  return new Response(Buffer.from(b64.trim(), 'base64'), { headers: { 'Content-Type': isWebp ? 'image/webp' : 'image/jpeg', 'Cache-Control': 'public, max-age=31536000, immutable' } });
}
