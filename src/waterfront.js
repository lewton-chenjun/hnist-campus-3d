function buildWaterfront({ at, span, surface, board, roof }) {
  const { pools, water, rim, jetty, clinic, entries } = WF;
  const plank = '#a67753',
    edge = '#695443',
    metal = '#405953';
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  for (let j = 0; j < 12; j++) {
    ctx.fillStyle = choose(['#bd9168', '#b78862', '#bc8863', '#b4815d']);
    ctx.fillRect(0, (j * 256) / 12, 512, 22);
    for (let k = 0; k < 43; k++) {
      ctx.fillStyle = rand() < 0.5 ? '#603e2327' : '#e7d39d3a';
      ctx.fillRect(rand() * 512, (j * 256) / 12 + rand() * 20, rand() * 150, 1);
    }
    ctx.fillStyle = '#684a33';
    ctx.fillRect(0, (j * 256) / 12, 512, 1.9);
    for (const i of [10, 237, 276, 500]) ctx.fillRect(i, (j * 256) / 12 + 9, 3, 3);
  }
  const timber = lambert(0xffffff, { map: canvasTex(canvas), side: T.DoubleSide });
  function promenade(path, w, id, y) {
    // Miter the deck itself, rails and support beams at every turn.
    let previous,
      dist = 0;
    for (let i = 0; i < path.length; i++) {
      const p = path[i],
        b = path[Math.min(i + 1, path.length - 1)],
        a = path[Math.max(0, i - 1)];
      let left = i ? Math.atan2(p[1] - a[1], p[0] - a[0]) : Math.atan2(b[1] - p[1], b[0] - p[0]);
      const right = i === path.length - 1 ? left : Math.atan2(b[1] - p[1], b[0] - p[0]),
        turn = Math.atan2(Math.sin(right - left), Math.cos(right - left)) * 0.5,
        f = local(...p, left + turn),
        pt = (s) => f(0, s / Math.cos(turn)),
        h = y(p[1]);
      if (previous) {
        const len = Math.hypot(p[0] - a[0], p[1] - a[1]),
          n = Math.ceil(len / 2.65),
          r = w * 0.5;
        surface(
          id,
          timber,
          [at(previous.pt(-r), previous.h), at(previous.pt(r), previous.h), at(pt(r), h), at(pt(-r), h)],
          [
            [0, dist / 2.8],
            [1, dist / 2.8],
            [1, (dist + len) / 2.8],
            [0, (dist + len) / 2.8],
          ],
        );
        for (const s of [-1, 1]) {
          const l = previous.pt(s * (r - 0.14)),
            k = pt(s * (r - 0.14));
          const pos = (t, off) => [
            l[0] + t * (k[0] - l[0]),
            previous.h + t * (h - previous.h) + off,
            l[1] + t * (k[1] - l[1]),
          ];
          span(pos(0, -0.22), pos(1, -0.22), edge, 0.26, 0.42);
          if (id === 'lake') {
            surface(id, '#857c6e', [pos(0,-0.2), pos(1,-0.2), pos(1,-1.3), pos(0,-1.3)]);
            if (s > 0) continue;
          }
          for (let j = 0; j < n; j++) {
            const t = j / n,
              u = (j + 1) / n,
              [x, v, z] = pos(t, 0),
              m = pos((u + t) / 2, 0);
            if (id !== 'lake' && j % 2 === 0) cylinder('#777d72', x, v / 2 - 0.46, z, 0.174, v + 0.64);
            // The outer handrail runs past the shore entrances. The island and the stage have crossways.
            if (
              id === 'lake' &&
              entries.some(
                ([a, b]) =>
                  (s > 0 || (a === 496 && b === -132) || (a === 375 && b === -279)) &&
                  Math.hypot(a - m[0], b - m[2]) < (a === 496 ? 7.4 : 4.3),
              )
            )
              continue;
            span(pos(t, 0), pos(t, 1.08), metal, 0.105);
            for (const level of [0.37, 0.71, 1.08])
              span(
                pos(t, level),
                pos(u, level),
                level === 1.08 ? plank : metal,
                level === 1.08 ? 0.125 : 0.042,
              );
          }
        }
        dist += len;
      }
      previous = { pt, h };
    }
  }
  promenade(D.site.walk, 5.2, 'lake', lakeLevel);
  promenade([...jetty.slice(0, -1), [54, 332.5]], 3.45, 'pavilion', () => rim);
  // A six-sided timber pavilion. Curved hip ridges rise at the corners.
  const polar = (i, r) => [54 + Math.cos((i * PI) / 3) * r, 328 + Math.sin((i * PI) / 3) * r];
  roof(
    'pavilion',
    Array.from({ length: 6 }, (_, i) => polar(i, 5.55)),
    rim + 0.01,
    plank,
  );
  for (let j = 0; j < 6; j++) {
    const p = polar(j, 4.64),
      q = polar(j + 1, 4.64);
    span(at(p, water - 1.3), at(p, rim + 3.86), '#803d2c', 0.34);
    span(at(p, rim + 3.32), at(q, rim + 3.32), '#96432b', 0.32, 0.5);
    span(at(polar(j, 5.38), rim - 0.23), at(polar(j + 1, 5.38), rim - 0.23), edge, 0.38, 0.46);
    if (j !== 1) {
      span(at(p, rim + 0.47), at(q, rim + 0.47), plank, 0.54, 0.13);
      span(at(p, rim + 1.0), at(q, rim + 1.0), '#8d422e', 0.12);
      for (let i = 1; i < 9; i++) {
        const a = p[0] + ((q[0] - p[0]) * i) / 9,
          b = p[1] + ((q[1] - p[1]) * i) / 9;
        box('#99492b', a, rim + 0.5, b, 0.076, 1, 0.076);
      }
    }
    for (const [r0, r1, base, h] of [
      [6.35, 1.8, 3.53, 1.65],
      [2.65, 0.05, 5.09, 1.55],
    ]) {
      function tile(t, u) {
        const radius = r0 + (r1 - r0) * t,
          a = polar(j, radius),
          b = polar(j + 1, radius);
        return [
          a[0] + (b[0] - a[0]) * u,
          rim + base + h * t * t + 0.57 * (2 * u - 1) ** 4 * (1 - t) ** 2,
          a[1] + (b[1] - a[1]) * u,
        ];
      }
      for (let k = 0; k < 6; k++) {
        const t = k / 6,
          v = (k + 1) / 6;
        span(tile(t, 0), tile(v, 0), '#89948d', 0.17);
        for (let m = 0; m < 12; m++) {
          const u = m / 12,
            w = (m + 1) / 12;
          surface('pavilion', m % 2 ? '#3a5259' : '#47626a', [
            tile(t, u),
            tile(v, u),
            tile(v, w),
            tile(t, w),
          ]);
          if (k === 0) span(tile(0, u), tile(0, w), '#753b28', 0.14, 0.23);
        }
      }
    }
  }
  cylinder('#ba893c', 54, rim + 6.93, 328, 0.16, 0.89);
  topByPlace.pavilion = rim + 7.45;
  // Each pond has its own water surface and a stone-lined bank below the walk.
  const pads = new T.CircleGeometry(1, 11, 0.14, 6);
  pads.rotateX(-PI / 2);
  const petals = new T.SphereGeometry(1, 5, 3);
  const plantLayers = (buildWaterfront.plants = { pads: [], flowers: [] });
  const waterMaterial = lake.material.clone();
  waterMaterial.defines = { LOTUS_BED: 1 };
  waterMaterial.uniforms = {
    ...lake.material.uniforms,
    lotusQuarter: seasonValue,
    tone: { value: new T.Color('#3c8983') },
  };
  buildWaterfront.tone = waterMaterial.uniforms.tone;
  for (const ring of pools) {
    // Keep separate instance counts so the spring and autumn thinning affects both ponds evenly.
    const padMat = lambert(0xffffff, { side: T.DoubleSide }),
      flowerMat = lambert(0xffffff);
    roof('lotus', ring, water, waterMaterial);
    ring.forEach((a, i) => {
      const b = ring[(i + 1) % ring.length],
        l = Math.hypot(a[0] - b[0], a[1] - b[1]),
        n = Math.ceil(l / 2);
      span(at(a, water - 0.23), at(b, water - 0.23), '#958f78', 0.74, 2.1);
      span(at(a, water + 0.83), at(b, water + 0.83), '#d4cbb5', 0.98, 0.22);
      for (let j = 0; j < n; j++) {
        const t = j / n,
          x = a[0] + t * (b[0] - a[0]),
          z = a[1] + t * (b[1] - a[1]);
        if (Math.abs(x - 54) < 2.5 && z > 340) continue;
        if (j % 3 === 0) instance(ballG, plain, '#799342', x, water + 0.77, z, 0.85, 0.59, 0.88);
      }
    });
    // Patches have open channels between them. Pink buds sit up above the leaves.
    for (let i = 0; i < 2850; i++) {
      const x = rand() * 195 - 56,
        z = rand() * 287 + 67;
      if (
        !inside(x, z, ring) ||
        Math.hypot(x - 54, z - 328) < 6 ||
        onJetty(x, z) ||
        ground(x, z) > water + 0.05
      )
        continue;
      if (Math.sin(x * 0.195) + Math.cos(z * 0.155) + Math.sin(0.23 * (x + z)) < -0.99) continue;
      for (let j = 0; j < 13; j++) {
        const a = rand() * PI * 2,
          r = rand() ** 0.45 * 4.4,
          u = x + r * Math.cos(a),
          v = z + r * Math.sin(a),
          s = 0.36 + rand() * 0.56;
        if (onJetty(u, v) || !inside(u, v, ring) || ground(u, v) > water) continue;
        const h = water + 0.13 + rand() * 0.3;
        const [key] = instance(
          pads,
          padMat,
          choose(['#7cab48', '#87b758', '#498340', '#337744', '#46934f', '#679e41', '#598742']),
          u,
          h,
          v,
          s,
          1,
          s * 0.95,
          a,
          rand() * 0.42 - 0.21,
          rand() * 0.32,
        );
        if (!plantLayers.pads.includes(key)) plantLayers.pads.push(key);
        if (rand() > 0.056) continue;
        const bloom = (g, c, ...args) => {
          const [k] = instance(g, flowerMat, c, ...args);
          if (!plantLayers.flowers.includes(k)) plantLayers.flowers.push(k);
        };
        bloom(cylG, '#79984c', u, water + 0.44, v, 0.024, 0.92, 0.024);
        bloom(petals, '#ffc35d', u, water + 0.92, v, 0.12, 0.13, 0.12);
        for (let k = 0; k < 7; k++) {
          const angle = (k * PI * 2) / 7;
          bloom(
            petals,
            k % 2 ? '#ff92b8' : '#ffdae1',
            u + 0.13 * Math.cos(angle),
            water + 0.97,
            v + 0.13 * Math.sin(angle),
            0.1,
            0.23,
            0.12,
            angle,
            0,
            -0.68,
          );
        }
      }
    }
  }
  // Clinic on the opposite side of the road. The canopy faces the sports halls.
  const [x, z, ang] = clinic,
    a = ang * DEG,
    F = blockAt(x, z, a, ground(x, z)),
    f = local(x, z, a);
  F('#f1f2e8', -25.3, 2.98, 0, 1.1, 0.34, 16);
  F('#296f7a', -27.4, 3.23, 0, 5.3, 0.45, 11.8);
  F('#395f69', -25.48, 1.43, 0, 0.24, 2.86, 7, glass);
  for (const side of [-1, 1]) F('#eaece1', -29.5, 1.55, side * 5, 0.28, 3.1, 0.29);
  board(
    'hospital',
    '校医院',
    at(f(-25.79, -5), ground(x, z) + 7.5),
    at(f(-25.79, 5), ground(x, z) + 7.5),
    2.7,
    '#edf4f0',
    '#147279',
  );
  F('#e4eeef', -25.2, 9, -6.6, 0.22, 2.74, 2.72);
  for (const [h, w] of [
    [0.66, 2.24],
    [2.24, 0.66],
  ])
    F('#d62c3a', -25.39, 9, -6.6, 0.18, h, w);
}
function lotusSeason(n, night) {
  const { pads, flowers } = buildWaterfront.plants;
  for (const k of [...pads, ...flowers]) {
    const m = batches.get(k).mesh;
    m.count = Math.floor(
      m.instanceMatrix.count * (pads.includes(k) ? [0.42, 1, 0.62, 0] : [0.13, 1, 0.06, 0])[n],
    );
    m.material.color.set(n === 2 ? '#edbb79' : '#ffffff');
  }
  buildWaterfront.tone.value.set(night ? '#153941' : ['#579b91', '#367f76', '#487c76', '#6a858c'][n]);
}
