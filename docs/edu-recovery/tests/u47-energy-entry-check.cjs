const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname, '../../..');
const read = name => fs.readFileSync(path.join(root, name), 'utf8');
const pilot = 'review/r125/app/measurement/';
const appId = 'edu9-tee-u4-app6';
const index = require(path.join(root, 'app/learning-index/index.js'));
const data = { window: {} };
vm.runInNewContext(read('app/catalog-data.js'), data);
const { EDU_DATA } = data.window;
const book = 'book-cdcff93a7971';
const rows = index.makeRows(EDU_DATA, book);
const application = rows.find(row => row.id === 'Uygulama 4.6');
assert.deepEqual([application.start, application.end], [111, 112]);
const local = 'file:///edu/';
const outer = new URL(index.sharedShellPath(application), local + 'app/learning-index/index.html');
assert.equal(outer.searchParams.get('lessonId'), appId);
const overview = rows.find(row => row.catalogId === 'edu9-tee-4-7');
assert.equal(new URL(index.sharedShellPath(overview), outer).searchParams.get('lessonId'), 'edu9-tee-4-7');
assert.equal(index.sharedShellPath({ id: 'Uygulama 4.6', path: 'app/installation/lesson.html?lesson=tools' }).includes(appId), false);

const state = { window: {} };
vm.runInNewContext(read('app/lesson-shell/registry.js'), state);
const catalog = state.window.EDU_LESSON_SHELL_REGISTRY;
assert.equal(catalog.filter(item => item.id === appId).length, 1);
const entry = new URL(catalog.find(item => item.id === appId).path, outer);
assert.equal(entry.searchParams.get('entry'), appId);
const shell = read('app/lesson-shell/lesson.html');
const map = vm.runInNewContext('(' + shell.slice(shell.indexOf('function lessonForHref'), shell.indexOf("select.addEventListener('change'")) + ')', {
  URL, catalog, location: outer
});
assert.equal(map(entry.href, outer).id, appId);
assert.equal(map(local + 'app/measurement/lesson.html?lesson=energy', outer).id, 'edu9-tee-4-7');

let redirected;
const firstScript = name => read(name).match(/<script>([\s\S]*?)<\/script>/)[1];
vm.runInNewContext(firstScript('app/measurement/lesson.html'), {
  URLSearchParams, window: {},
  location: { search: entry.search, hash: '', replace(url) { redirected = new URL(url, entry); } }
});
assert.equal(redirected.pathname, '/edu/' + pilot + 'lesson.html');
assert.equal(redirected.searchParams.get('entry'), appId);
assert.equal(redirected.searchParams.get('narration'), 'rich-v1');
assert.equal(map(redirected.href, outer).id, appId);
vm.runInNewContext(firstScript(pilot + 'lesson.html'), {
  URLSearchParams, window: {},
  location: { search: redirected.search, hash: '', replace() { assert.fail('dedicated pilot URL should settle'); } }
});

const reader = { window: {}, URLSearchParams, location: redirected };
const runtime = read(pilot + 'runtime.js');
const entryLine = runtime.split('\n').find(line => line.includes('entries=Object.freeze'));
vm.runInNewContext(entryLine + ';window.entry=entry;', reader);
assert.equal(reader.window.entry.lesson, 'energy');
assert.equal(reader.window.entry.order, 'Uygulama 4.6');
assert.deepEqual(Array.from(reader.window.entry.pages), [111, 112]);
console.log('Catalogue → ALTIN shell → R125 redirect, lesson identity and return routing PASS');

const modelContext = vm.createContext({ window: {} });
for (const file of [pilot + '../cgi/renderer.js', pilot + '../batch/models.js', pilot + 'models.js', pilot + 'content.js']) {
  vm.runInContext(read(file), modelContext);
}
const model = modelContext.window.EDU_MEASURE_MODEL;
const lesson = modelContext.window.EDU_MEASURE.find(item => item.key === 'energy');
assert.equal(lesson.id, 'edu9-tee-4-7');
assert(runtime.includes("const key='Elektrik_EDU:'+d.id+':measure:v1'"));
const active = { ...model.initial('energy'), enabled: true };
const near = (actual, expected) => assert(Math.abs(actual - expected) < 1e-9);
const after = model.step(active, 10);
const result = model.energyStudy(after);
near(result.powerW, 6);
near(result.kWh, .001);
near(result.last, 100.001);
assert.equal(result.minutes, 10);
assert.equal(model.energyDisplayText(after), '100.001000');
assert.deepEqual(model.validSnapshot(model.snapshot(after), 'energy'), model.snapshot(after));
for (const flags of [{ main: false }, { load1: false }, { enabled: false }, { connection: 'wrong' }]) {
  const changed = { ...after, ...flags };
  const next = model.step(changed, 10);
  near(model.energyStudy(next).powerW, 0);
  near(next.energy, after.energy);
  near(model.energyStudy(next).last, result.last);
}
near(result.book.kWh, 1 / 6);
near(model.indexDifference('100', '100,166667').kWh, .166667);
assert.equal(model.indexDifference('101', '100').status, 'decrease');
console.log('R125 existing storage identity, 6 W virtual load, four interrupted states and book calculation PASS');
