// Scripted persona walkthroughs on the Expo WEB export. These are SIMULATED walkthroughs (no real users).
// Usage: node tools/walkthrough.mjs <label>
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import puppeteer from 'puppeteer-core';
const root = path.resolve(import.meta.dirname, '..'); const label = process.argv[2] ?? 'run';
const dist = path.join(root, 'dist');
const server = http.createServer((req, res) => { const p = req.url.split('?')[0]; let f = path.join(dist, p === '/' ? 'index.html' : p); if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) f = path.join(dist, 'index.html'); res.writeHead(200, { 'content-type': f.endsWith('.js') ? 'text/javascript' : f.endsWith('.html') ? 'text/html' : 'application/octet-stream' }); fs.createReadStream(f).pipe(res); });
await new Promise((r) => server.listen(0, r));
const browser = await puppeteer.launch({ executablePath: process.env.BROWSER ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--no-sandbox'] });
const page = await browser.newPage(); await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2 });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms)); const T = (t) => `[data-testid="${t}"]`;
let taps = 0; let steps = [];
const load = async () => { await page.goto(`http://localhost:${server.address().port}/`, { waitUntil: 'networkidle0' }); await page.waitForSelector(T('tab-shifts')); };
const tap = async (tid, what) => { await page.waitForSelector(T(tid)); await page.click(T(tid)); await sleep(120); taps++; steps.push(`Tap: ${what}`); };
const select = async (id) => { await page.click(T('user-picker')); await sleep(80); await page.click(T(`user-${id}`)); await sleep(120); };
const text = (tid) => page.$eval(T(tid), (e) => e.innerText);
const see = (s) => steps.push(`See: ${s}`);
const out = [];
async function walk(persona, goal, fn) { taps = 0; steps = []; await load(); let result = {}; try { result = await fn(); } catch (e) { result = { achieved: false, issue: 'ERROR ' + e.message }; } out.push({ persona, goal, steps, taps, ...result }); console.log(`${result.achieved ? 'GOAL MET' : 'GOAL NOT MET'} ${persona} (${taps} taps)${result.issue ? ' — issue: ' + result.issue : ''}`); }
const cards = () => page.$$eval('[data-testid^="shift-"]', (e) => e.length);

await walk('P1 Maria (Coordinator)', 'See which shifts have nobody or too few people, and see when someone releases a shift, without phoning around', async () => {
  await select('v1'); steps.push('Select demo user P1');
  const s0 = await text('coverage-summary'); see(`summary: ${s0.split('\n')[1]}`);
  await tap('filter-needs', 'filter "Needs people"'); const n = await cards(); see(`${n} shifts need people (empty ones are marked EMPTY)`);
  // Raili releases her shift, then Maria looks again (same device, local state: simulates the shared view)
  await select('v3'); await tap('tab-mine', 'as Raili: My shifts'); await tap('mine-s3', 'as Raili: open her Tuesday shift'); await tap('release', 'as Raili: Release shift');
  await select('v1'); await tap('tab-shifts', 'as Maria: Shifts');
  const s1 = await text('coverage-summary'); see(`summary after release: ${s1.split('\n')[1]}`);
  const ok = s0.includes('5 shifts EMPTY') && s1.includes('6 shifts EMPTY');
  return { achieved: ok, issue: 'The coordinator sees the released shift only because all demo users share one local state; real sharing needs a backend (out of scope).' };
});
await walk('P2 Eetu (Student)', 'Find an empty morning shift that fits this week and take it', async () => {
  await select('v2'); steps.push('Select demo user P2');
  await tap('filter-needs', 'filter "Needs people"'); const n1 = await cards(); see(`${n1} cards after filter`);
  await tap('shift-s5', 'open Wed 16 Dec morning shift (EMPTY)'); await tap('signup', 'Sign up'); see(await text('notice'));
  await tap('back', 'Back'); const n2 = await cards(); const kept = n2 === n1; see(`after Back the list shows ${n2} cards (filter kept: ${kept})`);
  await tap('tab-mine', 'My shifts'); const mine = await page.$$eval('[data-testid^="mine-"]', (e) => e.length); see(`My shifts shows ${mine} shift`);
  return { achieved: mine === 1, issue: kept ? 'none' : 'The "Needs people" filter is reset after returning from a shift (list shows all 13 shifts again), so browsing several empty shifts needs the filter to be tapped again each time.', filterKept: kept };
});
await walk('P3 Raili (Retired)', 'Check Tuesday morning shift and the cat notes at large text size', async () => {
  await tap('text-size', 'Text: Large'); await tap('tab-mine', 'My shifts'); const b = await text('next-banner'); see(`banner: ${b.replace(/\n/g, ' | ')}`);
  await tap('mine-s3', 'open the Tuesday shift'); const c = await text('cat-notes'); see(`cat notes: ${c.replace(/\n/g, ' | ')}`);
  const y = await page.evaluate(() => { const b = document.querySelector('[data-testid="back"]'); return Math.round(b.getBoundingClientRect().top); });
  see(`at Large text the first content (Back button) starts ${y}px from the top of an 844px screen`);
  return { achieved: b.includes('Tue 15 Dec') && c.includes('Miro'), issue: `At Large text the blue header takes ${y}px (${Math.round((y / 844) * 100)}%) of the screen height before any content.` };
});
await walk('P4 Timo (Driver)', 'Know which cat, which carrier, which clinic for the vet trip', async () => {
  await select('v4'); steps.push('Select demo user P4');
  await tap('tab-mine', 'My shifts'); await tap('mine-s12', 'open Fri 18 Dec vet trip (his shift)'); const v = await text('vet-box'); see(`vet box: ${v.replace(/\n/g, ' | ')}`);
  await tap('tab-shifts', 'Shifts'); const marked = (await page.$(T('lacks-s4'))) !== null; if (marked) see('list card of the medication round already says: ' + (await text('lacks-s4'))); await tap('shift-s4', 'try the medication round anyway'); const d = await text('block-reason'); see(`blocked: ${d}`);
  return { achieved: ['Cat: Miro', 'Carrier:', 'Clinic:', 'Address:'].every((x) => v.includes(x)), issue: marked ? 'none' : 'The driver has to open a card to learn it is not for him (see P5).' };
});
await walk('P5 Nina (New volunteer)', 'Sign up for a shift she is allowed to do, and avoid restricted tasks', async () => {
  await select('v5'); steps.push('Select demo user P5');
  const lab = await page.$$eval('[data-testid^="lacks-"]', (e) => e.length); see(`restricted shifts marked on the list cards: ${lab}`);
  if (lab === 0) { await tap('shift-s4', 'open Tue 15 Dec evening shift (looks like any other shift)'); const r = await text('block-reason'); see(`blocked only on the detail screen: ${r}`); await tap('back', 'Back'); }
  else { const t4 = await text('lacks-s4'); see(`list card of Tue 15 Dec evening medication round says: ${t4}; she skips it`); }
  await tap('shift-s5', 'open Wed 16 Dec morning shift'); await tap('signup', 'Sign up'); see(await text('notice'));
  return { achieved: (await page.$(T('release'))) !== null, issue: lab === 0 ? 'The list does not show which shifts need training, so Nina wasted 2 taps (open + Back) on a shift she cannot take. Same for vet trips and every other restricted shift.' : 'none', restrictedMarked: lab, wastedTaps: lab === 0 ? 2 : 0 };
});
fs.mkdirSync(path.join(root, 'docs', 'test-results'), { recursive: true });
fs.writeFileSync(path.join(root, 'docs', 'test-results', `walkthrough-${label}.json`), JSON.stringify({ label, date: new Date().toISOString(), note: 'Simulated walkthroughs on Expo web, no real users', out }, null, 2));
await browser.close(); server.close();
