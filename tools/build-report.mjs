// Builds CatShelterShifts_Report.pdf from docs/DESIGN_REPORT.md + generated tables. Usage: npm run report
import fs from 'node:fs'; import path from 'node:path'; import puppeteer from 'puppeteer-core'; import MarkdownIt from 'markdown-it';
import { ANS, MATRIX, PERSONAS, FEATURES } from './kano-data.mjs';
import { REQS, FUNCS } from './req-data.mjs';

const root = path.resolve(import.meta.dirname, '..');
const SRC = process.argv[2] ?? 'docs/DESIGN_REPORT.md';
const PDF = process.argv[3] ?? 'CatShelterShifts_Report.pdf';
const read = (p) => fs.readFileSync(path.join(root, p), 'utf8');
const esc = (s) => String(s).replace(/\|/g, '\\|').replace(/\n/g, ' ');
const table = (head, rows) => `| ${head.join(' | ')} |\n|${head.map(() => '---').join('|')}|\n${rows.map((r) => `| ${r.map(esc).join(' | ')} |`).join('\n')}\n`;

// ---- Kano
const matrix = '**Kano evaluation table** (G s8). Rows: answer when the app **has** the feature. Columns: answer when it does **not** have it. M must-be, P performance, A attractive, I indifferent, R reverse, Q questionable.\n\n' +
  table(['has it ↓ / has not →', ...ANS], ANS.map((r) => [`**${r}**`, ...MATRIX[r]]));
const detail = FEATURES.map((f) => `#### ${f.id} ${f.name} (${f.fn})\n\n` + table(['Persona', 'Has it', 'Has not', 'Class', 'Reason'],
  f.answers.map((a, i) => [`${PERSONAS[i].id} ${PERSONAS[i].name}`, a.f, a.d, `**${f.classes[i]}**`, a.why]))).join('\n');
const summary = table(['Feature', ...PERSONAS.map((p) => `${p.id} ${p.role}`), 'Consolidated', 'Scope'],
  FEATURES.map((f) => [`${f.id} ${f.name}`, ...f.classes, `**${f.consolidated}**`, f.scope]));
const uiOf = Object.fromEntries(REQS.filter((r) => r[4] !== '–').flatMap((r) => r[4].split(', ').map((k) => [k, new Set()])));
for (const r of REQS) for (const k of r[4].split(', ')) if (uiOf[k]) r[5].split(', ').forEach((u) => uiOf[k].add(u));
const kcheck = table(['Persona', 'Must-be (M) features', 'Present in the UI as', 'Complete?'], PERSONAS.map((p, i) => {
  const ms = FEATURES.filter((f) => f.classes[i] === 'M');
  return [`${p.id} ${p.name}`, ms.map((f) => f.id).join(', ') || '–', ms.map((f) => `${f.id}: ${[...(uiOf[f.id] ?? [])].join(' ')}`).join('; ') || '–', ms.every((f) => uiOf[f.id]?.size) ? 'Yes' : 'No'];
}));

// ---- Functions, requirements
const funcTable = table(['ID', 'Sub-function', 'Kano', 'What it does'], FUNCS);
const reqTable = table(['ID', 'Pattern', 'Requirement', 'F', 'K', 'UI'], REQS.map((r) => [r[0], r[2], r[3], r[1], r[4], r[5]]));

// ---- Test table from real results
const ui = JSON.parse(read('docs/test-results/ui-run2-after.json'));
const unit = read('docs/test-results/unit-tests.txt');
const unitIds = new Set([...unit.matchAll(/✔ (R[\d/R]+) /g)].flatMap((m) => m[1].split('/')));
const rows = [];
for (const r of REQS) {
  const mine = ui.results.filter((x) => new RegExp(`^${r[0]}([a-z]|$)`).test(x.id));
  for (const x of mine) rows.push([x.id, x.procedure, x.expected, x.actual.length > 160 ? x.actual.slice(0, 157) + '...' : x.actual, x.result, `Web run 2${unitIds.has(r[0]) ? ' + unit' : ''}`]);
  if (!mine.length) rows.push([r[0], '–', '–', '–', 'Not Tested', '']);
}
const testTable = table(['ID', 'Test procedure (do this)', 'Expected', 'Actual', 'Result', 'Evidence'], rows) +
  `\nBrowser: ${ui.browser}, viewport ${ui.viewport}, run at ${ui.date}. Evidence files: \`docs/test-results/ui-run2-after.json\`, \`unit-tests.txt\`, screenshots in \`docs/screenshots/run2-after/\`. Result summary: ${ui.results.filter((x) => x.result === 'Pass').length} of ${ui.results.length} browser checks Pass, 14 of 14 unit tests Pass.\n`;

// ---- Walkthroughs
const wb = JSON.parse(read('docs/test-results/walkthrough-before.json')).out;
const wa = JSON.parse(read('docs/test-results/walkthrough-after.json')).out;
const walk = wb.map((b, i) => { const a = wa[i];
  const steps = (s) => s.steps.map((x) => `${x}`).join('<br>');
  return `#### ${b.persona}\n\n**Goal:** ${b.goal}\n\n` + table(['', 'Before improvement', 'After improvement'], [
    ['Steps (script)', steps(b), steps(a)],
    ['Goal reached', b.achieved ? 'Yes' : 'No', a.achieved ? 'Yes' : 'No'],
    ['Taps', b.taps, a.taps],
    ['Usability issue', b.issue, a.issue]]); }).join('\n');

// ---- compact versions for the short report
const SHORT = { K1: 'See shifts with status', K2: 'Sign up + own shifts', K3: 'Training check', K4: 'No double booking', K5: 'Release a shift', K6: 'Cat notes', K7: 'Vet trip details', K8: 'Large text, big buttons', K9: 'Next-shift banner', K10: 'In-app chat' };
const WHY = { K1: 'Empty shifts are found too late (case).', K2: 'Volunteers must be able to take shifts; fewer phone calls.', K3: 'New volunteers sign up for medication (case).', K4: 'Two people for one shift, none for another (case).', K5: 'Swaps get lost in the chat (case).', K6: 'Notes are on paper (case); new volunteer needs them.', K7: 'Driver lacks clinic or carrier (case).', K8: 'Retired volunteer: old phone, large text (case).', K9: 'Cheap help to remember a shift (assumption).', K10: 'Repeats the 200-message chat problem (case).' };
const kanoCompact = table(['Feature and main reason', ...PERSONAS.map((p) => p.id), 'Result'], FEATURES.map((f) => [`**${f.id} ${SHORT[f.id]}** – ${WHY[f.id]}`, ...f.answers.map((a, i) => `${a.f} / ${a.d} → **${f.classes[i]}**`), `**${f.consolidated}**: ${f.scope}`]));
const GOALS = ['See empty shifts, see releases', 'Find an open shift and take it', 'Check Tuesday shift and cat notes at large text', 'Know cat, carrier, clinic for the trip', 'Take an allowed shift, avoid restricted ones'];
const ISSUES = ["No app issue. The released shift is visible to others only because all demo users share one device (no backend) → unchanged, prototype limit","Filter was reset after Back → fixed (R22)","Header takes about 20 % of the screen at Large text → not changed (open issue)","Had to open a restricted shift to learn it was not for him → fixed (R8)","Restricted shifts looked normal, 2 wasted taps → fixed (R8)"];
const walkCompact = table(['Persona', 'Goal', 'Goal reached (final app)', 'Taps before → after', 'Issue found in the first version → result'], wb.map((b, i) => [b.persona, GOALS[i], wa[i].achieved ? 'Yes' : 'No', `${b.taps} → ${wa[i].taps}`, ISSUES[i]]));
const testCompact = table(['ID', 'Test: do this → expect this', 'Actual', 'Result'], rows.map((r) => [r[0], `${r[1]} → ${r[2]}`, r[3].length > 90 ? r[3].slice(0, 87) + '...' : r[3], r[4] + (unitIds.has(r[0].replace(/[a-z]$/, '')) ? ' (+unit)' : '')]));
const reqCompact = table(['ID', 'EARS pattern', 'Requirement', 'F', 'K'], REQS.map((r) => [r[0], r[2], r[3], r[1], r[4]]));
fs.writeFileSync(path.join(root, 'docs', 'KANO_DETAIL.md'), '# Kano analysis: all answers with reasons (generated by tools/build-report.mjs)\n\nEstimates from the case description, not survey results.\n\n' + matrix + '\n' + detail + '\n### Summary\n\n' + summary);
const tr = '# Test results (generated by tools/build-report.mjs from docs/test-results/*)\n\n' +
 'Test types: **unit** = node:test on src/logic.ts; **web** = headless Chrome 159 on the Expo web export, viewport 390x844; **build** = tsc / expo-doctor / exports. **No physical device, screen reader or system font-scale test was done.**\n\n' +
 '## Commands and outcomes\n\n' + table(['Command','Outcome'],[['npx tsc --noEmit','No errors (docs/test-results/tsc.txt)'],['npm test','14 of 14 pass (unit-tests.txt)'],['npx expo-doctor','20/20 checks passed (expo-doctor.txt)'],['npx expo install --check','Dependencies are up to date'],['npx expo export --platform web','Exported'],['npx expo export --platform android','Bundled to .hbc; build check only (android-bundle.txt)'],['node tools/ui-test.mjs run1-before','23 of 23 (app before improvement, no R8/R22)'],['node tools/ui-test.mjs run2-after','25 of 25 (final app)'],['node tools/walkthrough.mjs before / after','Simulated persona walkthroughs, see report 8.3']]) +
 '\n## Requirement verification (final app, run 2)\n\n' + testTable + '\n## Test corrections during development\n\nFirst browser run: R3 and R4 failed because the expected counts written into the test were wrong (app correct, test fixed); one script clicked Back on the wrong tab; R16 measured a hidden noscript element (scan fixed). The before-walkthrough was regenerated from the committed v1 code after it had been run against the improved build by mistake.\n';
fs.writeFileSync(path.join(root, 'docs', 'TEST_RESULTS.md'), tr);
const mmd = (n) => '```mermaid\n' + read(`docs/diagrams/${n}.mmd`).trim() + '\n```';
let md = read(SRC)
  .replace('{{KANO_COMPACT}}', kanoCompact).replace('{{WALK_COMPACT}}', walkCompact).replace('{{TEST_COMPACT}}', testCompact).replace('{{REQ_COMPACT}}', reqCompact)
  .replace('{{MATRIX}}', matrix).replace('{{KANO_DETAIL}}', detail).replace('{{KANO_SUMMARY}}', summary).replace('{{KANO_CHECK}}', kcheck)
  .replace('{{FUNC_TABLE}}', funcTable).replace('{{REQ_TABLE}}', reqTable).replace('{{TEST_TABLE}}', testTable).replace('{{WALKTHROUGH}}', walk)
  .replace('{{MMD:blackbox}}', mmd('blackbox')).replace('{{MMD:system}}', mmd('system'));
fs.writeFileSync(path.join(root, 'docs', 'DESIGN_REPORT.built.md'), md);

const html = new MarkdownIt({ html: true }).render(md);
const css = `body{font-family:Segoe UI,Arial,sans-serif;font-size:10.5pt;line-height:1.4;color:#111;margin:0}
h1{font-size:19pt;color:#1F4E79;border-bottom:3px solid #1F4E79;margin:22px 0 6px}
h2{font-size:14pt;color:#1F4E79;margin-top:18px;border-bottom:1px solid #bbb} h3{font-size:12pt} h4{font-size:10.5pt;margin:12px 0 4px}
table{border-collapse:collapse;width:100%;margin:8px 0;font-size:8.6pt;page-break-inside:auto} tr{page-break-inside:avoid} th,td{border:1px solid #999;padding:3px 5px;vertical-align:top;text-align:left} th{background:#E8F0F8} td:first-child{min-width:3.2em}
code,pre{font-size:8.5pt;background:#f3f3f3} pre{padding:8px;white-space:pre-wrap;border:1px solid #ccc;page-break-inside:avoid}
img{max-width:100%} .title{margin-top:120px;text-align:left} .title h1{border:0;font-size:30pt;page-break-before:avoid} .title h3{color:#444;font-weight:400}
.note{border:2px solid #1F4E79;padding:8px 12px;background:#F4F8FC;margin-top:30px} .pagebreak{page-break-after:always}
.shots{display:flex;gap:8px;justify-content:center;margin:8px 0;page-break-inside:avoid} .shots figure{margin:0;width:24%;text-align:center;font-size:8pt} .shots figure img{width:100%;border:1px solid #888}
.shots.two figure{width:17%} h1,h2,h3,h4{page-break-after:avoid} img[alt]{display:block;margin:6px auto;max-height:230mm}`;
const out = path.join(root, 'docs', 'report.html');
fs.writeFileSync(out, `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Cat Shelter Shifts report</title><style>${css}</style></head><body>${html}</body></html>`);

const browser = await puppeteer.launch({ executablePath: process.env.BROWSER ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--no-sandbox', '--allow-file-access-from-files'] });
const page = await browser.newPage();
await page.goto('file:///' + out.replace(/\\/g, '/'), { waitUntil: 'networkidle0' });
await page.pdf({ path: path.join(root, PDF), format: 'A4', printBackground: true, margin: { top: '16mm', bottom: '16mm', left: '14mm', right: '14mm' }, displayHeaderFooter: true, headerTemplate: '<span></span>', footerTemplate: '<div style="font-size:8px;width:100%;text-align:center;color:#555">Cat Shelter Shifts · Khaled Ahmed · page <span class="pageNumber"></span> / <span class="totalPages"></span></div>' });
await browser.close();
console.log('PDF written');
