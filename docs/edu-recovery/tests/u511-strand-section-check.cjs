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
function renderMeasurements(state) {
  const paragraphs = [];
  const p = { append(...nodes) { paragraphs.push(...nodes); }, replaceChildren() { paragraphs.length = 0; } };
  vm.runInNewContext(source + '\nupdate();', {
    M, d: { key: state.key }, state, p, fmt, el,
    table: (rows, headings) => ({ rows, headings }), draw() {}
  });
  return paragraphs;
}
function measure(state) {
  return renderMeasurements(state).find(node => node.text?.startsWith('Özgün pekiştirme'));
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
const cableLabels = {
  NYA: 'NYA', NYAF: 'NYAF', NYFAZ: 'NYFAZ', NYM: 'NYM', TTR: 'NYMHY/TTR',
  ZIL: 'Zil teli', DT8: 'DT8', DT12: 'DT12', TELEFON: 'Telefon', COAX: 'Koaksiyelde', DATA: 'Ağ kablosunda'
};
assert.deepEqual(Object.keys(cableLabels).sort(), Object.keys(M.specs).sort());
for (const [type, label] of Object.entries(cableLabels)) {
  const nodes = renderMeasurements({ ...M.initial('types'), type });
  assert.equal(nodes.filter(node => node.text?.startsWith('Kitap kapsamı · ')).length, 1);
  assert(nodes.some(node => node.text?.startsWith('Kitap kapsamı · ' + label)));
  const spec = M.specs[type];
  const shape = spec.coax ? 'dielektrik, ekran ve dış kılıf' : spec.pair ? '4 bükümlü çifti' : spec.n + ' damar ve damar başına ' + spec.strands + ' metal tel';
  assert(nodes.some(node => node.text?.startsWith('Özgün kesit modeli · ') && node.text.includes(shape)));
}
for (const key of ['structure', 'tools', 'joints']) {
  assert(!renderMeasurements(M.initial(key)).some(node => node.text?.startsWith('Özgün kesit modeli')));
}
console.log('11 cable selections, separate book/model labels and scoped output PASS');
const preparation = { raw: 'örtüyor', stripped: 'kaldırılmış', damaged: 'kopmuş teller', sleeve: 'ek yalıtım kılıfı' };
for (const area of [.5, 1.5, 6]) {
  const intact = { ...M.initial('tools'), area, stage: 'stripped' };
  for (const [stage, clue] of Object.entries(preparation)) {
    const state = { ...intact, stage };
    const nodes = renderMeasurements(state);
    assert(nodes.some(node => node.text?.startsWith('Kitap kapsamı · ')));
    assert(nodes.some(node => node.text?.startsWith('Özgün sanal hazırlama · ') && node.text.includes(clue)));
    if (stage === 'damaged') {
      const r = M.calc(state);
      assert(Math.abs(r.r / M.calc(intact).r - 1.25) < 1e-12);
      assert(nodes.some(node => node.text?.includes('Azaltılmış kesit '+fmt(r.remaining)+' mm²') && node.text.includes('yüzde 25')));
    } else {
      assert.equal(M.calc(state).r, M.calc(intact).r);
      assert(!nodes.some(node => node.text?.includes('yüzde 25')));
    }
  }
}
for (const key of ['structure', 'types', 'joints']) {
  assert(!renderMeasurements(M.initial(key)).some(node => node.text?.startsWith('Özgün sanal hazırlama')));
}
console.log('12 preparation readouts, intact/damaged resistance and scoped output PASS');

for (const [joint, clue] of Object.entries({straight:'Çift düz ek', T:'Düğümlü T', terminal:'makaron yalıtır'})) {
  for (const current of [.1, 2, 5]) for (const contact of [.001, .1, .5]) {
    const state = {...M.initial('joints'), joint, current, contact};
    const nodes = renderMeasurements(state);
    assert(nodes.some(n => n.text?.startsWith('Kitap kapsamı · ') && n.text.includes(clue)));
    assert(nodes.some(n => n.text?.startsWith('Özgün temas modeli · ')));
    assert(nodes.some(n => n.text?.includes(Number(current*contact).toLocaleString('tr-TR',{maximumFractionDigits:6})+' V')));
    assert(Math.abs(M.calc(state).contactLoss-current*current*contact)<1e-12);
    assert(Math.abs(M.calc({...state,contact:contact*2}).contactLoss-2*M.calc(state).contactLoss)<1e-12);
  }
}
for (const key of ['structure','types','tools']) {
  assert(!renderMeasurements(M.initial(key)).some(n=>n.text?.startsWith('Özgün temas modeli · ')));
}
console.log('27 joint states, contact voltage/loss and scope isolation PASS');
