const { Readable } = require('stream');
const { pipeline } = require('stream/promises');

module.exports = async (req, res) => {
  const k = String((req.query && req.query.k) || '');
  if (!/^[\w-]+\/\d{3}$/.test(k)) return res.status(400).send('Bad request');
  try {
    const r = await fetch(`https://github.com/niqabistar5-blip/Nubi/releases/download/${k}.mp3`);
    if (!r.ok || !r.body) return res.status(r.status || 502).send('Audio no encontrado');
    res.statusCode = 200;
    res.setHeader('Content-Type', 'audio/mpeg');
    const len = r.headers.get('content-length');
    if (len) res.setHeader('Content-Length', len);
    res.setHeader('Cache-Control', 'public, max-age=86400');
    await pipeline(Readable.fromWeb(r.body), res);
  } catch (e) {
    if (!res.headersSent) res.status(502).send('Error al descargar');
    else res.destroy();
  }
};
