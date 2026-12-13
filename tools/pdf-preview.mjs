// Renders selected PDF pages to PNG (for visual inspection) using pdf.js inside headless Chrome. Usage: node tools/pdf-preview.mjs 1 5 9
import fs from 'node:fs'; import path from 'node:path'; import http from 'node:http'; import puppeteer from 'puppeteer-core';
const root = path.resolve(import.meta.dirname, '..'); const pages = process.argv.slice(2).map(Number);
const out = process.env.PREVIEW_DIR ?? path.join(root, 'tmp-preview'); fs.mkdirSync(out, { recursive: true });
const pdfDir = path.join(import.meta.dirname, 'node_modules', 'pdfjs-dist', 'build');
const srv = http.createServer((req, res) => { const u = req.url.split('?')[0]; const f = u === '/doc.pdf' ? path.join(root, 'CatShelterShifts_Report.pdf') : u === '/' ? null : path.join(pdfDir, u);
  if (f && !fs.existsSync(f)) { res.writeHead(404); return res.end(); }
  if (!f) { res.writeHead(200, { 'content-type': 'text/html' }); return res.end('<canvas id=c></canvas>'); }
  res.writeHead(200, { 'content-type': f.endsWith('.mjs') ? 'text/javascript' : 'application/pdf' }); fs.createReadStream(f).pipe(res); });
await new Promise((r) => srv.listen(0, r)); const base = `http://localhost:${srv.address().port}`;
const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--no-sandbox'] });
const p = await b.newPage(); await p.setViewport({ width: 900, height: 1250 }); await p.goto(base + '/');
const n = await p.evaluate(async (base) => { const lib = await import(base + '/pdf.mjs'); lib.GlobalWorkerOptions.workerSrc = base + '/pdf.worker.mjs'; window.doc = await lib.getDocument({ url: base + '/doc.pdf' }).promise; window.lib = lib; return doc.numPages; }, base);
console.log('pages', n);
for (const pg of pages.length ? pages : Array.from({ length: n }, (_, i) => i + 1)) {
  await p.evaluate(async (pg) => { const page = await doc.getPage(pg); const vp = page.getViewport({ scale: 1.5 }); const c = document.getElementById('c'); c.width = vp.width; c.height = vp.height; await page.render({ canvasContext: c.getContext('2d'), viewport: vp }).promise; }, pg);
  await (await p.$('#c')).screenshot({ path: path.join(out, `p${String(pg).padStart(2, '0')}.png`) });
}
await b.close(); srv.close();
