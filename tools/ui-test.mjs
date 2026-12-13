// Browser UI tests of the Expo WEB export (mobile viewport 390x844) using system Edge.
// Usage: node tools/ui-test.mjs <label>   (label e.g. "run1" or "run2-after-improvement")
// Needs: `npx expo export --platform web` first (creates ./dist).
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import puppeteer from 'puppeteer-core';

const root = path.resolve(import.meta.dirname, '..');
const label = process.argv[2] ?? 'run';
const shotDir = path.join(root, 'docs', 'screenshots', label);
fs.mkdirSync(shotDir, { recursive: true });
const dist = path.join(root, 'dist');
const mime = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.ico': 'image/x-icon', '.json': 'application/json', '.ttf': 'font/ttf' };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]);
  let f = path.join(dist, p === '/' ? 'index.html' : p);
  if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) f = path.join(dist, 'index.html');
  res.writeHead(200, { 'content-type': mime[path.extname(f)] ?? 'application/octet-stream' });
  fs.createReadStream(f).pipe(res);
});
await new Promise((r) => server.listen(0, r));
const url = `http://localhost:${server.address().port}/`;

const browser = await puppeteer.launch({ executablePath: process.env.BROWSER ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--no-sandbox'] });
const page = await browser.newPage();
await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2 });

const results = [];
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const T = (tid) => `[data-testid="${tid}"]`;
const load = async () => { await page.goto(url, { waitUntil: 'networkidle0' }); await page.waitForSelector(T('tab-shifts')); };
const click = async (tid) => { await page.waitForSelector(T(tid)); await page.click(T(tid)); await sleep(150); };
const body = () => page.evaluate(() => document.body.innerText);
const has = (b, ...xs) => xs.every((x) => b.includes(x));
const user = async (id) => { await click('user-picker'); await click(`user-${id}`); };
const isDisabled = (tid) => page.$eval(T(tid), (e) => e.getAttribute('aria-disabled') === 'true');
const shot = async (name) => { await page.screenshot({ path: path.join(shotDir, name + '.png') }); };
async function check(id, proc, expected, fn) {
  let pass = false, actual = '';
  try { const r = await fn(); pass = r.pass; actual = r.actual; } catch (e) { actual = 'ERROR: ' + e.message; }
  results.push({ id, procedure: proc, expected, actual, result: pass ? 'Pass' : 'Fail' });
  console.log(`${pass ? 'PASS' : 'FAIL'} ${id} — ${actual}`);
}
const ids = () => page.$$eval('[data-testid^="shift-"]', (els) => els.map((e) => e.getAttribute('data-testid').slice(6)));

// ---- R1, R2, R3 (app start as P3 Raili)
await load();
await check('R1', 'Open the app', '13 shift cards on the first screen, ordered by date and start time',
  async () => { const l = await ids(); const exp = ['s1','s2','s3','s13','s4','s5','s6','s7','s8','s12','s9','s10','s11']; return { pass: JSON.stringify(l) === JSON.stringify(exp), actual: l.join(',') }; });
await check('R2', 'Read the first cards', 'Each card shows date, 24-hour time range and text status with count',
  async () => { const t = await page.$eval(T('shift-s1'), (e) => e.innerText); const t2 = await page.$eval(T('shift-s5'), (e) => e.innerText); return { pass: has(t, 'Mon 14 Dec', '07:00–10:00', 'NEEDS 1 MORE', '(1/2)') && has(t2, 'EMPTY', '(0/2)'), actual: (t + ' | ' + t2).replace(/\n/g, ' ') }; });
await check('R3', 'Read the top of the Shifts screen', 'Shows number of EMPTY shifts (5) and shifts needing more people (5)',
  async () => { const t = await page.$eval(T('coverage-summary'), (e) => e.innerText); return { pass: has(t, '5 shifts EMPTY', '5 need more people'), actual: t.replace(/\n/g, ' | ') }; });
await shot('01-shifts-normal');
await check('R4', 'Tap "Needs people"', 'Only not-full shifts are listed (10 cards; full shifts s2, s7, s12 hidden)',
  async () => { await click('filter-needs'); const l = await ids(); return { pass: l.length === 10 && !l.includes('s2') && !l.includes('s7') && !l.includes('s12'), actual: `${l.length} cards: ${l.join(',')}` }; });
await shot('02-shifts-filter-needs');
await click('filter-all');

if (!label.includes('before')) await check('R22', 'Tap "Needs people", open a shift, tap Back', 'Filter is still active (10 cards, not 13)',
  async () => { await click('filter-needs'); await click('shift-s5'); await click('back'); const l = await ids(); await click('filter-all'); return { pass: l.length === 10, actual: l.length + ' cards after Back' }; });

// ---- R19, R20 navigation
await check('R19', 'Look at Shifts, My shifts and a detail screen', 'Tabs "Shifts" and "My shifts" are visible on each',
  async () => { const a = []; a.push(await page.$(T('tab-mine')) !== null && await page.$(T('tab-shifts')) !== null);
    await click('shift-s5'); a.push(await page.$(T('tab-mine')) !== null); await click('back'); await click('tab-mine'); a.push(await page.$(T('tab-shifts')) !== null); await click('tab-shifts'); return { pass: a.every(Boolean), actual: a.join(',') }; });
await check('R20', 'Tap a shift card, then "Back"', 'Detail screen opens; Back returns to the list',
  async () => { await click('shift-s5'); const d = await body(); const okOpen = has(d, 'Sign up') && !(await page.$(T('shift-s1'))); await click('back'); const okBack = (await page.$(T('shift-s1'))) !== null; return { pass: okOpen && okBack, actual: `detail open=${okOpen}, back to list=${okBack}` }; });

// ---- R5, R10, R11, R17, R21 (as P2 Eetu)
await check('R21', 'Select demo user P2 Eetu in the header', 'Header shows "Eetu (Student volunteer)"',
  async () => { await user('v2'); const t = await page.$eval(T('user-picker'), (e) => e.innerText); return { pass: has(t, 'Eetu', 'Student volunteer'), actual: t }; });
await check('R5', 'As Eetu open s5 (Wed 07:00, empty) and tap "Sign up"', 'Confirmation message shown; shift now lists Eetu',
  async () => { await click('shift-s5'); await click('signup'); const n = await page.$eval(T('notice'), (e) => e.innerText); const b = await body(); await shot('03-signup-confirmation'); return { pass: has(n, 'You are signed up') && has(b, 'Volunteers: Eetu') && has(b, 'NEEDS 1 MORE'), actual: n.replace(/\n/g, ' ') }; });
await check('R10', 'Look at the same shift after signing up', '"Release shift" replaces "Sign up"',
  async () => { const rel = await page.$(T('release')) !== null; const su = await page.$(T('signup')) !== null; return { pass: rel && !su, actual: `release button=${rel}, sign up button=${su}` }; });
await check('R17', 'Open "My shifts" as Eetu', 'Lists only s5 (Wed 16 Dec)',
  async () => { await click('tab-mine'); const t = await body(); const n = await page.$$eval('[data-testid^="mine-"]', (e) => e.length); await shot('04-my-shifts-eetu'); return { pass: n === 1 && has(t, 'Wed 16 Dec', '07:00–10:00'), actual: `${n} shift(s)` }; });
await check('R11', 'Open s5 from My shifts, tap "Release shift"', 'Confirmation; shift EMPTY again; Sign up is back',
  async () => { await click('mine-s5'); await click('release'); const n = await page.$eval(T('notice'), (e) => e.innerText); const b = await body(); return { pass: has(n, 'You released') && has(b, 'EMPTY') && (await page.$(T('signup'))) !== null, actual: n.replace(/\n/g, ' ') }; });
await click('back'); await click('tab-shifts');

// ---- R6 full shift
await check('R6', 'Open s2 (FULL) as Eetu', '"Sign up" disabled and text "This shift is full."',
  async () => { await click('shift-s2'); const d = await isDisabled('signup'); const t = await page.$eval(T('block-reason'), (e) => e.innerText); return { pass: d && has(t, 'This shift is full.'), actual: `disabled=${d}; ${t}` }; });
await click('back');

// ---- R7 training (Nina)
await user('v5');
await check('R7', 'As Nina (new volunteer) open s4 (medication round)', '"Sign up" disabled; text names the missing medication training',
  async () => { await click('shift-s4'); const d = await isDisabled('signup'); const t = await page.$eval(T('block-reason'), (e) => e.innerText); await shot('05-training-block'); return { pass: d && has(t, 'Requires medication training'), actual: `disabled=${d}; ${t}` }; });
await click('back'); await page.$eval(T('shift-s4'), (e) => e.scrollIntoView({ block: 'center' })); await sleep(150); await shot('12-nina-list');
if (!label.includes('before')) await check('R8', 'As Nina look at the card of s4 on the Shifts list', 'Card shows "Not available: requires medication training"',
  async () => { const t = await page.$eval(T('shift-s4'), (e) => e.innerText); return { pass: has(t, 'Not available: requires medication training'), actual: t.replace(/\n/g, ' | ') }; });
await check('R17b', 'Open My shifts as Nina (no shifts)', 'Message "You have no shifts" and no next-shift banner',
  async () => { await click('tab-mine'); const t = await body(); const ban = await page.$(T('next-banner')); return { pass: has(t, 'You have no shifts') && !ban, actual: `banner=${!!ban}` }; });
await click('tab-shifts');

// ---- R9, R10, R18 (Raili)
await user('v3');
await check('R9', 'As Raili (has s3 Tue 07-10) open s13 (Tue 09:30-11:30)', '"Sign up" disabled; names the overlapping shift',
  async () => { await click('shift-s13'); const d = await isDisabled('signup'); const t = await page.$eval(T('block-reason'), (e) => e.innerText); await shot('06-conflict-block'); return { pass: d && has(t, 'Overlaps with your shift', 'Morning feeding and cleaning'), actual: `disabled=${d}; ${t}` }; });
await click('back');
await check('R10b', 'As Raili open s3 (already signed up)', 'Only "Release shift" is offered, no "Sign up"',
  async () => { await click('shift-s3'); const rel = await page.$(T('release')) !== null; const su = await page.$(T('signup')) !== null; return { pass: rel && !su, actual: `release=${rel}, signup=${su}` }; });
await check('R12', 'As Raili open s4 detail (Pätkä, Tiikeri)', 'Cat names and notes shown',
  async () => { await click('back'); await click('shift-s4'); const t = await page.$eval(T('cat-notes'), (e) => e.innerText); await shot('07-cat-notes'); return { pass: has(t, 'Pätkä', 'Medicine at 18:00', 'Tiikeri', 'chicken'), actual: t.replace(/\n/g, ' | ') }; });
await click('back');
await check('R18', 'Open My shifts as Raili', 'Banner "Next shift" with Tue 15 Dec 07:00–10:00',
  async () => { await click('tab-mine'); const t = await page.$eval(T('next-banner'), (e) => e.innerText); return { pass: has(t, 'Next shift', 'Tue 15 Dec', '07:00–10:00'), actual: t.replace(/\n/g, ' | ') }; });
await click('tab-shifts');

// ---- R13 vet trip (Timo)
await user('v4');
await check('R13', 'As Timo (driver) open s6 (vet trip)', 'Shows cat, carrier, clinic, address, appointment time; Sign up enabled',
  async () => { await click('shift-s6'); const t = await page.$eval(T('vet-box'), (e) => e.innerText); const en = !(await isDisabled('signup')); await shot('08-vet-trip'); return { pass: has(t, 'Cat: Pätkä', 'Carrier:', 'Clinic:', 'Address: Satamakatu 14', 'Appointment: 11:15') && en, actual: t.replace(/\n/g, ' | ') + ` | signup enabled=${en}` }; });
await check('R13b', 'As Timo open s1 (not a vet trip)', 'No vet trip box',
  async () => { await click('back'); await click('shift-s1'); const v = await page.$(T('vet-box')); return { pass: !v, actual: `vet box present=${!!v}` }; });
await click('back');

// ---- R14, R15, R16 readability
const fontScan = () => page.evaluate(() => { let min = 999; const out = []; document.querySelectorAll('body *:not(noscript):not(script)').forEach((e) => { if ([...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) { const s = parseFloat(getComputedStyle(e).fontSize); if (s < min) min = s; } }); const btn = [...document.querySelectorAll('[role="button"]')].map((b) => b.getBoundingClientRect().height); return { min, minBtn: Math.min(...btn), nBtn: btn.length }; });
await user('v3');
await check('R14', 'Measure computed font size of all text on Shifts, Detail and My shifts (normal text size)', 'Smallest text is at least 16 px',
  async () => { const a = await fontScan(); await click('shift-s4'); const b = await fontScan(); await click('back'); await click('tab-mine'); const c = await fontScan(); await click('tab-shifts'); const m = Math.min(a.min, b.min, c.min); return { pass: m >= 16, actual: `min font px: shifts ${a.min}, detail ${b.min}, mine ${c.min}` }; });
await check('R15', 'Measure the height of every button on the three screens', 'Every button is at least 48 px high',
  async () => { const a = await fontScan(); await click('shift-s4'); const b = await fontScan(); await click('back'); await click('tab-mine'); const c = await fontScan(); await click('tab-shifts'); const m = Math.min(a.minBtn, b.minBtn, c.minBtn); return { pass: m >= 48, actual: `min button height px: ${a.minBtn} / ${b.minBtn} / ${c.minBtn}` }; });
await check('R16', 'Tap "Text: Normal" to switch to Large; compare font size of the first card title', 'All text 1.3 times larger (18 px → 23.4 px)',
  async () => { const f = () => page.$eval(T('shift-s1'), (e) => parseFloat(getComputedStyle(e.querySelector('div,span')).fontSize)); const before = await page.$eval(T('shift-s1'), (e) => [...e.querySelectorAll('*')].filter((x) => [...x.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())).map((x) => parseFloat(getComputedStyle(x).fontSize))); await click('text-size'); const after = await page.$eval(T('shift-s1'), (e) => [...e.querySelectorAll('*')].filter((x) => [...x.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())).map((x) => parseFloat(getComputedStyle(x).fontSize))); await shot('09-shifts-large-text'); const fs2 = await fontScan(); await click('shift-s4'); await shot('10-detail-large-text'); await click('back'); const ratios = before.map((b, i) => +(after[i] / b).toFixed(2)); const ok = ratios.every((r) => Math.abs(r - 1.3) < 0.02); await click('text-size'); return { pass: ok && fs2.min >= 20, actual: `ratios ${[...new Set(ratios)].join(',')}; min font in large mode ${fs2.min}px` }; });

await page.evaluate(() => window.scrollTo(0, 0));
await click('user-picker'); await shot('11-user-picker'); await click('user-picker');

fs.mkdirSync(path.join(root, 'docs', 'test-results'), { recursive: true });
fs.writeFileSync(path.join(root, 'docs', 'test-results', `ui-${label}.json`), JSON.stringify({ label, date: new Date().toISOString(), viewport: '390x844 @2x', browser: await browser.version(), results }, null, 2));
const fails = results.filter((r) => r.result !== 'Pass');
console.log(`\n${results.length - fails.length}/${results.length} passed on ${await browser.version()}`);
await browser.close(); server.close();
process.exit(fails.length ? 1 : 0);
