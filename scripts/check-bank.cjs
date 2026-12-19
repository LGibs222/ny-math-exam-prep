// Checks src/data/practiceBank.js: every domain is a real module, every item has
// a stem, four distinct options, a valid key, and a rationale; no stem repeats one
// already in the app; and the answer key carries no position or length cue.
const fs = require('fs'), path = require('path'), { pathToFileURL } = require('url');
const root = path.join(__dirname, '..');
(async () => {
  const { PRACTICE_BANK } = await import(pathToFileURL(path.join(root, 'src/data/practiceBank.js')).href);
  const src = fs.readFileSync(path.join(root, 'src/App.jsx'), 'utf8').replace(/\r\n/g, '\n');
  const a = src.indexOf('const SUBTESTS'), b = src.indexOf('// ENGINE');
  const { PRETEST, POSTTEST, MODULES } = new Function(src.slice(a, b) + ';return {PRETEST,POSTTEST,MODULES}')();
  const norm = s => s.toLowerCase().replace(/\s+/g, ' ').trim();
  const seen = new Set([...PRETEST, ...POSTTEST, ...Object.values(MODULES).flatMap(m => m.practice || [])].map(q => norm(q.q)));
  let bad = 0, total = 0, longest = 0;
  const keys = [0, 0, 0, 0];
  const fail = (d, i, msg) => { bad++; console.log(`PROBLEM ${d} #${i + 1}: ${msg}`); };
  for (const [d, items] of Object.entries(PRACTICE_BANK)) {
    if (!MODULES[d]) { bad++; console.log(`PROBLEM no such module: ${d}`); continue; }
    const k = [0, 0, 0, 0];
    items.forEach((q, i) => {
      total++;
      if (!q.q || !q.r) fail(d, i, 'missing stem or rationale');
      if (!Array.isArray(q.a) || q.a.length !== 4) return fail(d, i, 'needs exactly four options');
      if (new Set(q.a.map(norm)).size !== 4) fail(d, i, 'duplicate options');
      if (!Number.isInteger(q.c) || q.c < 0 || q.c > 3) return fail(d, i, 'bad key');
      if (seen.has(norm(q.q))) fail(d, i, 'stem already used');
      seen.add(norm(q.q));
      if (/—/.test(q.q + q.a.join('') + q.r)) fail(d, i, 'em dash');
      k[q.c]++; keys[q.c]++;
      const len = q.a.map(x => x.length);
      if (len[q.c] === Math.max(...len) && len.filter(x => x === len[q.c]).length === 1) longest++;
    });
    console.log(`${d}: ${items.length} items, key A/B/C/D = ${k.join('/')}`);
  }
  const share = Math.round(100 * longest / total);
  console.log(`total ${total}, key A/B/C/D = ${keys.join('/')}, key is the single longest option in ${share}% of items`);
  if (Math.max(...keys) - Math.min(...keys) > 2) { bad++; console.log('PROBLEM answer positions are unbalanced'); }
  if (share > 35) { bad++; console.log('PROBLEM the key is the longest option too often'); }
  console.log(`problems ${bad}`);
  process.exit(bad ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
