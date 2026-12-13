// Renders docs/diagrams/*.mmd to PNG with mermaid (npm) in headless Chrome. Usage: node tools/render-diagrams.mjs
import fs from 'node:fs'; import path from 'node:path'; import puppeteer from 'puppeteer-core';
const root = path.resolve(import.meta.dirname, '..'); const dir = path.join(root, 'docs', 'diagrams');
const mermaidJs = path.join(import.meta.dirname, 'node_modules', 'mermaid', 'dist', 'mermaid.min.js');
const browser = await puppeteer.launch({ executablePath: process.env.BROWSER ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--no-sandbox'] });
const page = await browser.newPage(); await page.setViewport({ width: 1400, height: 900, deviceScaleFactor: 2 });
await page.setContent('<html><body style="margin:0;background:#fff"><div id="out"></div></body></html>');
await page.addScriptTag({ path: mermaidJs });
for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.mmd'))) {
  const code = fs.readFileSync(path.join(dir, f), 'utf8');
  const err = await page.evaluate(async (code) => {
    try { mermaid.initialize({ startOnLoad: false, theme: 'default', flowchart: { htmlLabels: true, useMaxWidth: false }, securityLevel: 'loose' });
      const { svg } = await mermaid.render('d' + Math.random().toString(36).slice(2), code); document.getElementById('out').innerHTML = svg; return null; } catch (e) { return String(e); }
  }, code);
  if (err) { console.log('ERROR', f, err); continue; }
  const el = await page.$('#out svg'); await el.screenshot({ path: path.join(dir, f.replace('.mmd', '.png')) });
  console.log('rendered', f);
}
await browser.close();
