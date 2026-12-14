// Optional visual regression test. Run with Playwright Core and Edge after building the site.
const { chromium } = require(
  require('node:fs').existsSync('.work/package/package.json') ? '../.work/package' : 'playwright-core',
);
const { pathToFileURL } = require('node:url');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
(async () => {
  const browser = await chromium.launch({
    channel: 'msedge',
    args: ['--use-angle=d3d11', '--enable-webgl', '--ignore-gpu-blocklist'],
  });
  try {
    const errors = [];
    const page = await browser.newPage({
      viewport: { width: 960, height: 540 },
      reducedMotion: 'no-preference',
    });
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('console', (e) => {
      if (e.type() === 'error') errors.push(e.text().slice(-800));
    });
    const root = pathToFileURL(path.resolve('index.html')).href;
    await page.goto(root + '?camera=315,5.8,3,337,6.7,9&season=summer&weather=wind&motion=1&time=09%3A40');
    await page.waitForFunction(() => window.campusReady && air.clock.value > 0.18, null, { timeout: 60000 });
    await page.click('#weather');
    await page.click('#motion');
    const paused = await page.evaluate(() => [motion, weather.mode, air.clock.value]);
    assert.equal(paused[0], false);
    assert.equal(paused[1], 'wind');
    await page.waitForTimeout(300);
    assert.equal(await page.evaluate(() => air.clock.value), paused[2]);
    await page.click('#motion');
    await page.waitForFunction((t) => air.clock.value > t + 0.14, paused[2]);
    await page.click('#motion');
    // Draw only actual forest geometry. Wind particles, people, sky and water cannot affect this test.
    const result = await page.evaluate(() => {
      const sceneTest = new T.Scene();
      sceneTest.background = new T.Color(0xe4eef9);
      sceneTest.add(new T.HemisphereLight(0xffffff, 0xbcc4cc, 1.9));
      const sunTest = new T.DirectionalLight(0xffebd9, 1.75);
      sunTest.position.set(1, 2, 3);
      sceneTest.add(sunTest);
      const view = new T.OrthographicCamera(-4.8, 4.8, 2.7, -2.7, 0.1, 50);
      view.position.set(0, 2, 10);
      view.lookAt(0, 2, 0);
      view.updateMatrixWorld();
      const flat = document.createElement('canvas');
      flat.width = 960;
      flat.height = 540;
      const ctx = flat.getContext('2d', { willReadFrequently: true });
      const init = (kind, lod, woodOnly = false) => {
        for (const o of [...sceneTest.children])
          if (o.isInstancedMesh) {
            sceneTest.remove(o);
            o.dispose();
          }
        const g = forest.groups.find((g) => g.kind === kind && g.lod === lod);
        for (const src of woodOnly ? [g.stem] : [g.stem, g.canopy]) {
          const m = new T.InstancedMesh(src.geometry, src.material, 2);
          for (let j = 0; j < 2; j++) {
            const mat = new T.Matrix4().makeRotationY(j * Math.PI * 0.5);
            mat.setPosition(-2.35 + 4.7 * j, 0, 0);
            m.setMatrixAt(j, mat);
            if (src === g.canopy) m.setColorAt(j, new T.Color(0x6b943e));
          }
          m.frustumCulled = false;
          sceneTest.add(m);
        }
      };
      const frame = (t) => {
        air.clock.value = t;
        renderer.render(sceneTest, view);
        ctx.drawImage(renderer.domElement, 0, 0, 960, 540);
        return ctx.getImageData(0, 0, 960, 540).data;
      };
      const diff = (a, b, y0 = 0, y1 = 540) => {
        let v = 0;
        for (let i = y0 * 3840; i < y1 * 3840; i += 4) v += Math.abs(a[i + 1] - b[i + 1]);
        return v / (960 * (y1 - y0));
      };
      const centroid = (im, side) => {
        let sum = 0,
          n = 0;
        for (let y = 30; y < 320; y += 2)
          for (let x = 480 * side; x < 480 * (side + 1); x++) {
            if (im[4 * (y * 960 + x) + 1] < 200) {
              sum += x;
              n++;
            }
          }
        return sum / n;
      };
      const out = { metrics: [], samples: [] };
      for (const [kind, lod, wood] of [
        [3, 2, false],
        [1, 1, false],
        [2, 0, false],
        [4, 2, true],
        [0, 1, true],
      ]) {
        init(kind, lod, wood);
        const row = [];
        for (const mode of ['clear', 'rain', 'wind']) {
          setWeather(mode);
          const frames = [0, 0.56, 1.12, 1.68, 2.24, 2.8].map((t) => frame(t));
          const delta = frames.slice(1).reduce((n, f, i) => n + diff(frames[i], f), 0) / 5;
          row.push(+delta.toFixed(3));
          if (mode === 'wind') {
            if (diff(frames[0], frame(0)) !== 0) throw Error('Wind is not reproducible at the same time');
            const fixed = diff(frames[0], frames[3], 463, 483);
            if (wood && fixed > 0.035) throw Error('Trunk base moved: ' + fixed);
            if (kind === 3) {
              for (const t of [0, 1.12, 2.24]) {
                frame(t);
                out.samples.push(flat.toDataURL('image/jpeg', 0.93).split(',')[1]);
              }
              out.direction = [0, 1].map((j) => {
                const avg = frames.map((f) => centroid(f, j)).reduce((a, b) => a + b, 0) / frames.length;
                setWeather('clear');
                const calm = centroid(frame(0), j);
                setWeather('wind');
                return +(avg - calm).toFixed(2);
              });
            }
          }
        }
        out.metrics.push({ kind, lod, wood, row });
      }
      setQuarter(3);
      setWeather('wind');
      renderScene();
      out.winter = forest.groups.every((g) => g.kind === 0 || g.kind === 2 || !g.canopy.visible);
      return out;
    });
    console.log(JSON.stringify(result.metrics), result.direction, result.winter);
    fs.mkdirSync('.work', { recursive: true });
    for (const [j, img] of result.samples.entries())
      fs.writeFileSync('.work/wind-test-' + j + '.jpg', Buffer.from(img, 'base64'));
    for (const { row } of result.metrics) {
      assert(row[2] > row[1] && row[1] > row[0] && row[2] > 0);
    }
    assert(result.direction.every((x) => x > 2));
    assert(result.winter);
    assert.deepEqual(errors, []);
    console.log('Tree-only motion, world wind direction, pause, repeatability and winter checks passed.');
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
