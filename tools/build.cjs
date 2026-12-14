const fs = require('node:fs'),
  path = require('node:path');
process.chdir(path.resolve(__dirname, '..'));
const read = (p) => fs.readFileSync('src/' + p, 'utf8').replace(/^\uFEFF/, '');
const media = {};
const view = JSON.parse(read('data/display.json'));
if ('red' in view || 'area' in view || !view.buildings.every((b) => ['', 'mainHall', 'foyer'].includes(b[1])))
  throw Error('Only the simplified display model is supported.');
const photos = [
  '181.webp',
  '183.webp',
  '184.webp',
  '188.webp',
  '190.webp',
  '193.webp',
  '197.webp',
  '198.webp',
  '199.webp',
  '200.webp',
  'bridge.webp',
  'corner.webp',
  'ground.webp',
  'lotus.webp',
  'nine.webp',
  'north.webp',
  'snow.webp',
  'sports.webp',
  'stage.webp',
  'swim.webp',
  'teaching.webp',
  'yifu.webp',
];
for (const f of photos)
  media[f.slice(0, -5)] = 'data:image/webp;base64,' + fs.readFileSync('src/data/' + f).toString('base64');
const licenses = ['THREE', 'REFERENCE']
  .map((n) => '/*\n' + read('vendor/' + n + '-LICENSE.txt') + '\n*/')
  .join('\n');
const blocks = {
  THREE: licenses + '\n' + read('vendor/three.min.js'),
  CSS: read('style.css'),
  DATA: `const DATA=${read('data/display.json')},MEDIA=${JSON.stringify(media)};`,
  SCENE:
    read('scene.js') +
    '\n' +
    read('landmarks.js') +
    '\n' +
    read('yifu.js') +
    '\n' +
    read('precincts.js') +
    '\n' +
    read('hill.js') +
    '\n' +
    read('parking.js') +
    '\n' +
    read('cast.js') +
    '\n' +
    read('life.js') +
    '\n' +
    read('sports.js') +
    '\n' +
    read('forest.js') +
    '\n' +
    read('waterfront.js') +
    '\n' +
    read('weather.js'),
  APP: read('app.js') + '\n' + read('viewfinder.js'),
};
const html = read('index.template.html').replace(/\/\*([A-Z]+)\*\//g, (_, k) => blocks[k]);
fs.mkdirSync('dist', { recursive: true });
for (const out of ['index.html', 'dist/index.html']) fs.writeFileSync(out, html);
console.log(
  'Built index.html and dist/index.html — ' + (Buffer.byteLength(html) / 1048576).toFixed(2) + ' MiB each',
);
