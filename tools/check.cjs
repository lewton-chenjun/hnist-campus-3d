const fs = require('node:fs'), assert = require('node:assert/strict'), vm = require('node:vm');
process.chdir(require('node:path').resolve(__dirname, '..'));
const page = fs.readFileSync('index.html','utf8');
assert.equal(page,fs.readFileSync('dist/index.html','utf8'));
const scripts = [...page.matchAll(/<script>([\s\S]*?)<\/script>/g)];
assert.equal(scripts.length,4);
for(const s of scripts) new vm.Script(s[1]);
const d=require('../src/data/display.json');
assert(!d.red && !d.area && !d.places.some(p=>p.id==='red'));
assert(d.buildings.every(b=>['','mainHall','foyer'].includes(b[1])));
const adj=d.nodes.map(()=>[]);
for(const [a,b] of d.edges){adj[a].push(b);adj[b].push(a);}
const seen=new Set([0]);
for(const n of seen)for(const m of adj[n])seen.add(m);
assert.equal(seen.size,adj.length);
assert(d.places.every(p=>seen.has(p.node)));
for(const label of ['关于这个项目（说明）','欢迎纠错','docs/views.md','issues/new?template=correction.yml'])assert(page.includes(label));
console.log('Public build verified',d.places.length,'places',seen.size,'nodes',d.plants.length,'trees');
