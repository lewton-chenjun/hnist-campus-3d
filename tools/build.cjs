const fs = require('node:fs'),
  path = require('node:path');
process.chdir(path.resolve(__dirname, '..'));
const read = (p) => fs.readFileSync('src/' + p, 'utf8').replace(/^\uFEFF/, '');
const media = {};
for (const f of fs.readdirSync('src/data').filter((n) => n.endsWith('.webp')))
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
