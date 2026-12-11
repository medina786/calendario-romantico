// Servidor local sin dependencias. Ejecuta npm start y visita http://localhost:4173.
// No se usa en GitHub Pages ni envía correos. No publica scripts ni archivos privados.
'use strict';
const http = require('node:http');
const fs = require('node:fs/promises');
const path = require('node:path');
const raiz = path.resolve(__dirname, '..');
const tipos = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp', '.mp3': 'audio/mpeg' };
http.createServer(async (req, res) => {
  try {
    const ruta = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    if (req.method !== 'GET' && req.method !== 'HEAD') { res.writeHead(405); res.end(); return; }
    const relativa = ruta === '/' ? 'index.html' : ruta.slice(1);
    if (!(relativa === 'index.html' || /^(assets|fotos|musica)\/[a-zA-Z0-9._/-]+$/.test(relativa))) throw new Error();
    const archivo = path.resolve(raiz, relativa);
    if (!archivo.startsWith(raiz + path.sep) || relativa.split('/').includes('..')) throw new Error();
    const contenido = await fs.readFile(archivo);
    res.writeHead(200, { 'Content-Type': tipos[path.extname(archivo)] || 'application/octet-stream', 'Cache-Control': 'no-store' });
    res.end(req.method === 'HEAD' ? undefined : contenido);
  } catch { res.writeHead(404); res.end('Archivo no encontrado'); }
}).listen(4173, '127.0.0.1', () => console.log('Tu calendario: http://localhost:4173 · Ctrl+C para detener.'));
