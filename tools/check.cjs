const fs = require('node:fs'),
  assert = require('node:assert/strict'),
  vm = require('node:vm');
process.chdir(require('node:path').resolve(__dirname, '..'));
const page = fs.readFileSync('index.html', 'utf8');
assert.equal(page, fs.readFileSync('dist/index.html', 'utf8'));
const scripts = [...page.matchAll(/<script>([\s\S]*?)<\/script>/g)];
assert.equal(scripts.length, 4);
for (const s of scripts) new vm.Script(s[1]);
const d = require('../src/data/display.json');
assert(!d.red && !d.area && !d.places.some((p) => p.id === 'red'));
assert(d.buildings.every((b) => ['', 'mainHall', 'foyer'].includes(b[1])));
const adj = d.nodes.map(() => []);
for (const [a, b] of d.edges) {
  adj[a].push(b);
  adj[b].push(a);
}
const seen = new Set([0]);
for (const n of seen) for (const m of adj[n]) seen.add(m);
assert.equal(seen.size, adj.length);
assert(d.places.every((p) => seen.has(p.node)));
for (const label of ['关于这个项目（说明）', '欢迎纠错', 'docs/views.md', 'issues/new?template=correction.yml'])
  assert(page.includes(label));
console.log('Public build verified', d.places.length, 'places', seen.size, 'nodes', d.plants.length, 'trees');

const dorms = ['s21', 's22', 's23'].map((id) => d.places.find((p) => p.id === id));
for (const [i, p] of dorms.entries()) {
  assert(d.buildings.some((b) => b[0] === p.id && b[2] === 6 && b[3] === 'dorm'));
  assert(p.desc.includes('电梯') && p.x < 40 && p.x > -36 && (i === 0 || p.z > dorms[i - 1].z));
  const [x, z] = d.nodes[p.node];
  assert(Math.abs(p.x - x) < 3 && Math.abs(p.z - z - 16) < 2);
  assert(!d.plants.some(([x, z]) => Math.abs(p.x - x) < 30 && Math.abs(p.z - z) < 9));
}
for (const label of ['单文件离线版', '完整离线版', 'HNIST-offline.zip', '21–23号学生公寓'])
  assert(page.includes(label));
const leaves = fs.readFileSync('src/forest.js', 'utf8');
assert(!/SpriteMaterial|TextureLoader|PlaneGeometry/.test(leaves));
console.log('Verified dorm entrances, pedestrian network, navigation note and download entries');
