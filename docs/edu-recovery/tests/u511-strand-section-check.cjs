const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname, '../../..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const modelContext = { window: {} };
vm.runInNewContext(read('app/installation/models.js'), modelContext);
const M = modelContext.window.EDU_INSTALL_MODEL;
const runtime = read('app/installation/runtime.js');
const source = runtime.slice(runtime.indexOf(' function explainStrandSection'), runtime.indexOf(" $('view').onchange=draw;"));
assert(source.includes('function update()'));
const fmt = n => Number(n).toLocaleString('tr-TR', { maximumFractionDigits: 3 });
const el = (tag, text) => ({ tag, text });
function measure(state) {
  const paragraphs = [];
  const p = { append(...nodes) { paragraphs.push(...nodes); }, replaceChildren() { paragraphs.length = 0; } };
  vm.runInNewContext(source + '\nupdate();', {
    M, d: { key: state.key }, state, p, fmt, el,
    table: (rows, headings) => ({ rows, headings }), draw() {}
  });
  return paragraphs.find(node => node.text?.startsWith('Özgün pekiştirme'));
}
for (const area of [.5, .75, 1, 1.5, 2.5, 4, 6]) {
  const state = { ...M.initial('structure'), area };
  const one = { ...state, strands: 1 };
  const bundle = { ...state, strands: 19 };
  const expectedDiameter = Math.sqrt(4 * area / Math.PI);
  assert(measure(one).text.includes('çapı yaklaşık ' + fmt(expectedDiameter) + ' mm'));
  const text = measure(bundle).text;
  assert(text.includes(fmt(area) + ' ÷ 19 ≈ ' + fmt(area / 19) + ' mm²'));
  assert(text.includes('tel çapı yaklaşık ' + fmt(expectedDiameter / Math.sqrt(19)) + ' mm'));
  assert(text.includes('toplam ' + fmt(area) + ' mm²'));
  assert.equal(M.calc(one).r, M.calc(bundle).r);
}
for (const key of ['types', 'tools', 'joints']) assert.equal(measure(M.initial(key)), undefined);
console.log('14 live strand readouts, equal DC resistance and 3 unaffected lessons PASS');
