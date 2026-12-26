const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const runtime = fs.readFileSync(path.resolve(__dirname, '../../../app/installation/runtime.js'), 'utf8');
const start = runtime.indexOf("  const extra=$('extra');", runtime.indexOf("$('labTitle').textContent='Özgün 7 yük"));
const end = runtime.indexOf('  window.reviewSafe=safe;', start);
assert(start >= 0 && end > start);
const source = runtime.slice(start, end);
const expected = [
  [true, 'kapalı bir yol'],
  [true, 'iki ayrı düğümü'],
  [true, 'İşaretli toplamları'],
  [true, '0,02 s'],
  [false, 'kısa devre'],
  [false, 'mekanik gücün'],
  [true, 'güç ile sürenin']
];

for (let exit = 0; exit < 8; exit++) {
  let focused;
  const el = (tag, textContent = '') => ({
    tag, textContent, children: [], attrs: {},
    append(...nodes) { this.children.push(...nodes); },
    replaceChildren() { this.children = []; },
    focus() { focused = this; },
    setAttribute(name, value) { this.attrs[name] = value; }
  });
  const extra = el('section');
  vm.runInNewContext(source, { el, $(id) { assert.equal(id, 'extra'); return extra; } });
  const [label, area, feedback] = extra.children;
  assert(label.textContent.startsWith('Özgün pekiştirme'));
  assert.equal(feedback.attrs.role, 'status');
  const first = area.children[0].textContent;
  let at = 0;
  let correct = 0;
  for (const bit of [2, 1, 0]) {
    const button = area.children[1 + ((exit >> bit) & 1)];
    const answer = button.textContent === 'Doğru';
    const [right, reason] = expected[at];
    button.onclick();
    if (answer === right) correct++;
    assert.equal(feedback.textContent.startsWith('Kararın doğru.'), answer === right);
    assert(feedback.textContent.includes(reason));
    assert.equal(focused, area.children[0]);
    at = 2 * at + (answer ? 1 : 2);
  }
  assert.equal(area.children[0].textContent, 'Çıkış ' + (exit + 1));
  assert(area.children[1].textContent.startsWith(correct + ' / 3 karar doğru.'));
  area.children[2].onclick();
  assert.equal(area.children[0].textContent, first);
  assert.equal(feedback.textContent, '');
  assert.equal(focused, area.children[0]);
}
console.log('8 exits, 24 decisions, explanations, focus and retry PASS');
