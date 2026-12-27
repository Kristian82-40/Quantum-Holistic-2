import { readFile, readdir } from 'fs/promises';
import path from 'path';
export const runtime = 'nodejs';
export async function GET(_req: Request, { params }: { params: Promise<{ name: string }> }) {
  const { name } = await params;
  if (!/^[a-z0-9-]+\.(jpg|svg)$/.test(name)) return new Response('Not found', { status: 404 });
  try {
    const dir = path.join(process.cwd(), 'public', 'qh-exacta');
    const files = (await readdir(dir)).filter(f => f.startsWith(name + '.b64.')).sort((a,b)=>Number(a.split('.').pop())-Number(b.split('.').pop()));
    if (!files.length) return new Response('Not found', { status: 404 });
    let b64 = '';
    for (const f of files) b64 += await readFile(path.join(dir, f), 'utf8');
    return new Response(Buffer.from(b64.trim(), 'base64'), { headers: { 'Content-Type': name.endsWith('.svg') ? 'image/svg+xml' : 'image/jpeg', 'Cache-Control': 'public, max-age=31536000, immutable' } });
  } catch { return new Response('Not found', { status: 404 }); }
}
