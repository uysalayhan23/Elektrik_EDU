const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname, '../../..');
const context = vm.createContext({ window: {} });
for (const file of ['app/cgi/renderer.js', 'app/batch/models.js', 'app/measurement/models.js', 'app/r28/pbr.js']) {
  vm.runInContext(fs.readFileSync(path.join(root, file), 'utf8'), context);
}
const { EDU_MEASURE_MODEL: model, EDU_R28_PBR: pbr } = context.window;
const near = (actual, expected) => assert(Math.abs(actual - expected) < 1e-9);
function hasLoadPath(edges, skipped) {
  const reached = new Set(['P']);
  for (let i = 0; i < edges.length; i++) {
    for (const edge of edges) {
      if (!edge.closed || ['source', 'meterU', skipped].includes(edge.type) || edge.label === skipped) continue;
      if (reached.has(edge.from)) reached.add(edge.to);
      if (reached.has(edge.to)) reached.add(edge.from);
    }
  }
  return reached.has('N');
}
let states = 0;
for (const key of ['watt', 'cos'])
for (const source of ['AC', 'DC'])
for (const xRatio of [-.75, 0, .75])
for (const voltage of [6, 12, 18])
for (const resistance of [12, 24, 48])
for (const enabled of [false, true])
for (const main of [false, true])
for (const load1 of [false, true])
for (const connection of ['correct', 'wrong']) {
  const state = { ...model.initial(key), source, xRatio, voltage, resistance, enabled, main, load1, connection };
  const topology = model.powerTopology(state);
  const result = model.calc(state);
  const edges = model.diagram(state);
  const connected = connection === 'correct';
  const live = enabled && main && connected && (key === 'watt' || source === 'AC');
  const X = source === 'AC' ? resistance * xRatio : 0;
  const U = live ? voltage : 0;
  const I = live && load1 ? voltage / Math.hypot(resistance, X) : 0;
  assert.equal(result.U, U);
  near(result.I, I);
  near(result.P, I ** 2 * resistance);
  near(result.Q, I ** 2 * X);
  near(result.S, U * I);
  near(result.S ** 2, result.P ** 2 + result.Q ** 2);
  assert.deepEqual(edges, topology.edges);
  const current = edges.find(edge => edge.type === 'meterI');
  const sense = edges.find(edge => edge.type === 'meterU');
  assert.deepEqual([current.from, current.to], connected ? ['A', 'T'] : ['IP', 'IN']);
  assert.deepEqual([sense.from, sense.to], connected ? ['T', 'R'] : ['UP', 'UN']);
  near(current.current, I);
  assert.equal(sense.current, 0);
  assert.equal(hasLoadPath(edges), connected && main && load1);
  for (const element of ['load', 'meterI', 'S1', 'S2']) assert(!hasLoadPath(edges, element));
  if (I) near(result.pf, resistance / Math.hypot(resistance, X));
  else assert.equal(result.pf, null);
  assert.equal(result.reading, key === 'cos' ? result.pf : connected ? result.P : null);
  const svg = model.powerSchematic(state);
  for (const edge of edges) {
    assert(svg.includes(`data-from="${edge.from}" data-to="${edge.to}" data-type="${edge.type}" data-current="${edge.current}"`));
  }
  assert.deepEqual(model.validSnapshot(model.snapshot(state), key), model.snapshot(state));
  states++;
}
console.log(`${states} power/topology/P-Q-S-PF/diagram/snapshot states PASS`);

const examples = {
  watt_dc: { key: 'watt', source: 'DC' },
  watt_ac: { key: 'watt', source: 'AC', xRatio: .75 },
  cos_capacitive: { key: 'cos', xRatio: -.75 },
  cos_load_open: { key: 'cos', load1: false },
  cos_disconnected: { key: 'cos', connection: 'wrong' }
};
const dir = process.argv[2];
if (dir) {
  fs.writeFileSync(path.join(dir, 'vertex.glsl'), pbr.vertex);
  fs.writeFileSync(path.join(dir, 'fragment.glsl'), pbr.fragment);
}
for (const [name, settings] of Object.entries(examples)) {
  const state = { ...model.initial(settings.key), enabled: true, ...settings };
  const mesh = pbr.pack(model.geometry(state), true);
  assert(mesh.length > 10000 && mesh.every(Number.isFinite));
  if (dir) {
    fs.writeFileSync(path.join(dir, name + '.bin'), Buffer.from(mesh.buffer, mesh.byteOffset, mesh.byteLength));
    fs.writeFileSync(path.join(dir, name + '.json'), JSON.stringify({
      axes: pbr.basis(pbr.presets.iso.yaw, pbr.presets.iso.pitch),
      distance: 8.8, count: mesh.length / 15, target: .22
    }));
    fs.writeFileSync(path.join(dir, name + '.svg'), '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 390">' + model.powerSchematic(state) + '</svg>');
  }
}
console.log('5 PBR mesh buffers PASS');
