export const config = { runtime: 'edge' };
export default async function handler(req) {
  const k = new URL(req.url).searchParams.get('k') || '';
  if (!/^[\w-]+\/\d{3}$/.test(k)) return new Response('Bad request', { status: 400 });
  const r = await fetch(`https://github.com/niqabistar5-blip/Nubi/releases/download/${k}.mp3`);
  return new Response(r.body, { status: r.status, headers: { 'content-type': r.ok ? 'audio/mpeg' : 'text/plain' } });
}
