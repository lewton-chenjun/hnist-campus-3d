// Photo-calibrated buildings and waterfront structures. Facets are batched by
// finish, with one place id per triangle for picking the contiguous wings.
function buildPrecincts() {
  const white = '#eeeee8',
    stone = '#c6c6be',
    dark = '#324954',
    aluminium = '#d7e1e1',
    blue = '#72afd2';
  const facets = new Map();
  function surface(id, color, pts, uv) {
    if (!facets.has(color))
      facets.set(
        color,
        bucket(
          'detail' + facets.size,
          typeof color === 'string' ? lambert(color, { side: T.DoubleSide }) : color,
        ),
      );
    const v = pts.length === 4 ? [0, 1, 2, 0, 2, 3] : [0, 1, 2];
    face(
      facets.get(color),
      id,
      v.map((i) => pts[i]),
      v.flatMap((i) => uv?.[i] || [0, 0]),
    );
  }
  function at(q, y) {
    return [q[0], y, q[1]];
  }
  function roof(id, p, y, col) {
    for (const tri of T.ShapeUtils.triangulateShape(
      p.map((q) => new T.Vector2(...q)),
      [],
    ))
      surface(
        id,
        col,
        tri.reverse().map((i) => at(p[i], y)),
      );
  }
  function span(a, b, color, r = 0.1, h = r) {
    const [x, y, z] = a,
      dx = b[0] - x,
      dz = b[2] - z,
      dy = b[1] - y;
    box(
      color,
      x + dx / 2,
      y + dy / 2,
      z + dz / 2,
      Math.hypot(dx, dy, dz) + r * 0.25,
      h,
      r,
      Math.atan2(dz, dx),
      plain,
      0,
      Math.atan2(dy, Math.hypot(dx, dz)),
    );
  }
  function board(id, txt, a, b, height, bg, ink, script = false) {
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(160 * Math.min(12, Math.hypot(a[0] - b[0], a[2] - b[2]) / height));
    canvas.height = 160;
    const c = canvas.getContext('2d');
    c.fillStyle = bg;
    c.fillRect(0, 0, canvas.width, 160);
    c.textBaseline = 'middle';
    c.textAlign = 'center';
    c.font = `bold ${script ? 129 : 118}px ${script ? 'KaiTi, STKaiti,' : ''} "Microsoft Yahei", sans-serif`;
    c.fillStyle = ink;
    c.shadowColor = '#0007';
    c.shadowBlur = 4;
    c.shadowOffsetY = 4;
    [...txt].forEach((char, i) =>
      c.fillText(char, canvas.width * (0.5 + ((i - (txt.length - 1) / 2) * 0.82) / txt.length), 83),
    );
    const m = lambert('#ffffff', { map: canvasTex(canvas), side: T.DoubleSide, emissive: 0x080906 });
    const up = ([x, y, z]) => [x, y + height, z];
    surface(
      id,
      m,
      [a, b, up(b), up(a)],
      [
        [0, 0],
        [1, 0],
        [1, 1],
        [0, 1],
      ],
    );
  }
  // The entrance faces the approach from the south. The lift core is part of the footprint.
  for (const p of D.places.filter((p) => /^s2[1-3]$/.test(p.id))) {
    const { x, z, id } = p,
      a = 0.061,
      xy = local(x, z, a),
      base = ground(x, z),
      B = blockAt(x, z, a, base);
    const panel = (text, u, v, y, w, h) => {
      const right = xy(u + w / 2, v),
        left = xy(u - w / 2, v);
      board(id, text, at(right, base + y), at(left, base + y), h, '#144e55', '#ffefd2');
    };
    B('#f1ece2', 0, 10.75, -10.65, 6.34, 22.3, 3.54);
    B('#526678', 0, 22, -10.7, 6.74, 0.33, 3.98);
    B('#4d6270', 0, 11, -12.46, 4.52, 21, 0.14);
    for (const dir of [-1, 1]) {
      B('#d4cbb8', dir * 2.7, 11, -12.61, 0.64, 22, 0.48);
      B('#6f8a91', dir * 0.46, 1.58, -12.65, 0.89, 2.95, 0.16);
      B('#c5d4d1', dir * 0.46, 1.68, -12.747, 0.51, 1.18, 0.05);
      B('#f5eddf', dir * 14.75, 10, 0, 1.03, 20.2, 18.42);
      B('#f0eadc', dir * 29.57, 10, 0, 0.93, 20.35, 18.42);
      for (let j = 0; j < 6; j++) {
        B('#e0dbcc', dir * 16.64, 3.31 + j * 3.25, -9.17, 26.8, 0.21, 0.56);
        B('#e0dbcc', dir * 16.64, 3.31 + j * 3.25, 9.17, 26.8, 0.21, 0.56);
      }
    }
    for (let i = 1; i < 6; i++) {
      const y = 3.25 * i + 0.36;
      B('#7ba2ad', 0, y + 1.6, -12.56, 4.04, 2.43, 0.08);
      for (let k = -1; k <= 1; k++) B('#ccbfa7', k * 1.04, y + 1.6, -12.62, 0.085, 2.49, 0.082);
      B('#f0ece1', 0, y + 0.04, -12.62, 4.57, 0.32, 0.28);
    }
    B('#394f55', 0, 3.38, -13.15, 7.36, 0.27, 2.78);
    B('#e4dfcf', 0, 3.59, -13.15, 7.42, 0.15, 2.86);
    const rise = base - ground(...xy(0, -16)) - 0.064;
    B('#ede6d7', 0, -0.09 - rise / 2, -14.28, 7.6, 0.32, 4.06, plain, -Math.atan(rise / 4.06));
    panel(p.name, 0, -14.63, 3.07, 5.1, 0.94);
    panel('电梯', 1.67, -12.68, 1.63, 0.88, 0.51);
    panel(id.slice(1), 0, -12.71, 19.05, 2.45, 2.3);
    const line = D.roads.find(
      ([w, pts]) => w === 3.2 && pts.length === 5 && Math.abs(pts[2][1] - z + 16) < 0.3,
    );
    const path = line[1];
    // Walkway ribbon samples the same terrain as the walking camera.
    for (let i = 1; i < path.length; i++) {
      const [x0, z0] = path[i - 1],
        [x1, z1] = path[i],
        N = Math.ceil(Math.hypot(x1 - x0, z1 - z0) / 2);
      const q = (j, s) => {
        const x = x0 + ((x1 - x0) * j) / N,
          z = z0 + ((z1 - z0) * j) / N + s;
        return [x, ground(x, z) + 0.12, z];
      };
      for (let j = 0; j < N; j++)
        surface(id, '#d7cdb8', [q(j, -1.62), q(j, 1.62), q(j + 1, 1.62), q(j + 1, -1.62)]);
    }
  }
  // Each bent roof ridge shares the footprint's mitres so no end tile protrudes through its neighbour.
  function ridge(id, p, y) {
    const center = D.site.wings[id];
    const strip = (line, offset) =>
      line.map(([x, z], i) => {
        const heading = (j) => Math.atan2(line[j + 1][1] - line[j][1], line[j + 1][0] - line[j][0]);
        const a = heading(Math.max(0, i - 1)),
          b = heading(Math.min(i, line.length - 2));
        const dx = (Math.cos(a) + Math.cos(b)) / 2,
          dz = (Math.sin(a) + Math.sin(b)) / 2;
        const s = offset / (dx * dx + dz * dz);
        return [x - s * dz, z + s * dx];
      });
    for (const side of [-1, 1]) {
      const outer = strip(center, side * 10.45);
      for (let i = 1; i < center.length; i++) {
        const a = at(outer[i - 1], y),
          b = at(outer[i], y),
          c = at(center[i], y + 1.6),
          d = at(center[i - 1], y + 1.6);
        surface(id, side > 0 ? '#434f67' : '#39455a', [a, b, c, d]);
        span(c, d, '#687181', 0.24, 0.18);
        span(a, b, white, 0.43, 0.52);
        const n = Math.round(Math.hypot(a[0] - b[0], a[2] - b[2]) / 2.1);
        const mix = (q, t, f) => q.map((v, j) => v * (1 - f) + t[j] * f);
        for (let k = 1; k < n; k++) span(mix(a, b, k / n), mix(d, c, k / n), '#515e73', 0.065, 0.065);
      }
      for (const i of [0, center.length - 1])
        surface(id, white, [at(center[i], y + 1.6), at(outer[i], y), at(center[i], y)]);
    }
    const [x, z] = center[0],
      a = Math.atan2(center[1][1] - z, center[1][0] - x),
      F = blockAt(x, z, a, y);
    for (let i = 0; i < 3; i++) {
      F('#e3e4df', 2.6, 1.02, 4 + i * 1.8, 1.8, 1.45, 1.15);
      F('#9da8ae', 2.6, 1.82, 4 + i * 1.8, 1.93, 0.18, 1.3);
    }
    const end = center.at(-1),
      g = blockAt(...end, Math.atan2(end[1] - center.at(-2)[1], end[0] - center.at(-2)[0]), y);
    g(white, -3.5, 1.2, 0, 6.4, 2.5, 12.7);
    g('#b5bec3', -3.5, 2.47, 0, 6.5, 0.16, 13);
    for (let i = -2; i <= 2; i++) g(dark, -0.23, 1.68, i * 2, 0.07, 0.98, 1.6, glass);
  }
  function teaching(id, handle, n, kind, p) {
    const modern = kind === 'slate',
      base = modern ? 13.6 : 13.2,
      fh = modern ? 3.72 : 3.87,
      top = base + n * fh;
    const shell = modern ? '#eff2f4' : '#ebe9dd';
    const floor = Math.min(base - 1, ...p.map((q) => ground(...q) - 0.6));
    const frontEdge = { t7: 524, t8: 563, t9: 589 }[id];
    roof(id, p, top, modern ? '#404c5d' : '#a5a6a0');
    for (let i = 0; i < p.length; i++) {
      const a = p[i],
        b = p[(i + 1) % p.length],
        dx = b[0] - a[0],
        dz = b[1] - a[1],
        len = Math.hypot(dx, dz),
        rot = Math.atan2(dz, dx);
      const F = blockAt(...a, rot, base),
        half = len / 2,
        midX = (a[0] + b[0]) / 2;
      const end = modern && Math.abs(len - 20.6) < 0.35;
      const front = !modern && midX > frontEdge - 3.1 && dz > 7;
      const lobby = handle === 'foyer' && dz > 12;
      surface(id, shell, [at(a, floor), at(a, top), at(b, top), at(b, floor)]);
      F('#a4a59f', half, 0.26, -0.02, len, 0.54, 0.23);
      if (!modern && n >= 5) {
        edgeBox(a, b, top + 0.36, 0.28, 0.72, shell);
        edgeBox(a, b, top + 3.58, 0.62, 1.1, blue);
        const count = Math.max(1, Math.round(len / 5.6));
        for (let j = 0; j < count; j++) F(white, (len * j) / count, fh * n + 1.83, 0, 0.44, 3.38, 0.48);
      } else edgeBox(a, b, top + 0.05, 0.46, 0.41, shell);
      if (len < 2.2) continue;
      const levels = lobby ? 3 : n;
      if (front && n >= 5) {
        for (let f = 1; f <= n; f++) F('#faf9f2', half, f * fh, -0.044, len, 0.094, 0.115);
        const m = len * 0.51;
        F('#243846', m, fh * n * 0.5, -0.075, 1.7, fh * n, 0.15, glass);
        for (let f = 0; f < n; f++) F(stone, m, f * fh, -0.17, 1.7, 0.11, 0.1);
      }
      if (end) {
        F(white, len * 0.77, (fh * n) / 2, -0.23, len * 0.46, fh * n, 0.56);
        F('#364857', len * 0.59, (fh * n) / 2, -0.55, 1.25, fh * n - 0.36, 0.12, glass);
      }
      for (let f = 0; f < levels; f++) {
        if (front && n >= 5 && f >= 2) continue;
        const start = front ? 1 : end ? 0.5 : Math.min(1.1, len * 0.08),
          stop = end ? len * 0.544 : len - start;
        const bays = Math.max(1, Math.round((stop - start) / (modern ? 3.35 : 4.18))),
          pitch = (stop - start) / bays;
        const wh = lobby ? 3.38 : modern ? 2.44 : 2.07,
          cy = f * fh + fh * 0.54;
        if (end || lobby) F('#293f4b', (stop + start) / 2, cy, -0.17, stop - start, wh + 0.2, 0.35, glass);
        for (let j = 0; j < bays; j++) {
          const u = start + (j + 0.5) * pitch,
            w = pitch * (modern ? 0.83 : 0.965);
          const depth = end || lobby ? 0.38 : 0.09;
          F((j + f * 2) % 5 ? '#364c5a' : '#435968', u, cy, -depth, w, wh, 0.12, glass);
          F('#698392', u, cy + wh * 0.33, -depth - 0.07, w - 0.08, 0.48, 0.045, glass);
          F('#a5afb2', u, cy, -depth - 0.078, 0.055, wh, 0.053);
          if (end || lobby) F(white, u + pitch * 0.5, cy, -depth - 0.1, 0.34, fh, 0.42);
        }
        F(
          modern ? white : stone,
          (stop + start) / 2,
          cy - wh / 2 - 0.11,
          end ? -0.36 : -0.13,
          stop - start + 0.12,
          0.19,
          end ? 0.91 : 0.42,
        );
      }
      if (modern && len > 24) {
        for (let u = 4; u < len - 2; u += 6.7) F(white, u, (fh * n) / 2, -0.18, 0.35, fh * n, 0.44);
        F('#344656', half, 1.66, -0.3, 7.6, 3.3, 0.5, glass);
        F('#d5dce1', half, 3.64, -1.9, 8.6, 0.38, 3.9);
        for (const s of [-1, 1]) F(white, half + s * 3.7, 1.8, -3.25, 0.3, 3.6, 0.3);
      }
    }
    if (modern) ridge(id, p, top + 0.12);
    topByPlace[id] = Math.max(topByPlace[id] || 0, top + 3.95);
  }
  for (const [id, handle, n, kind, p] of D.buildings)
    if (['slate', 'azure'].includes(kind)) teaching(id, handle, n, kind, p);
  // Stepped entrance wings. The nine building's projecting shaft is on its east elevation.
  for (const [id, x, z, rot, w] of [
    ['t9', 589, 683, 0, 7.4],
    ['t8', 563, 615, 0, 6.8],
    ['t7', 502, 579, PI / 2, 6.4],
  ]) {
    const F = blockAt(x, z, rot, 13.2),
      f = local(x, z, rot);
    F(blue, 0.05, 13.42, -w * 0.5, 7.64, 26.84, w);
    for (let k = 1; k <= 6; k++) F('#ddeaf3', 3.88, k * 3.87, -w * 0.5, 0.12, 0.15, w);
    F('#23384a', -0.2, 11.83, 2.2, 6.28, 23.66, 4.42, glass);
    for (let k = 0; k < 6; k++) {
      const h = 1.92 + k * 3.87;
      F(k % 3 === 2 ? '#426275' : '#364f64', 2.97, h, 2.2, 0.085, 3.42, 4.32, glass);
      for (const v of [1.51, 2.89]) F('#152f3b', 3.045, h, v, 0.12, 3.5, 0.075);
      for (const u of [-1.48, 0.15, 1.78]) F('#9bacb3', u, h, 4.47, 0.09, 3.5, 0.09);
      F('#587384', 3.06, h + 0.86, 2.2, 0.055, 0.54, 4.08, glass);
      F(white, -0.16, k * 3.87, 4.48, 6.35, 0.53, 0.37);
    }
    for (const i of [0, 4.4]) F(white, 3.1, 12, i, 0.48, 24.3, 0.57);
    for (let i = 0; i <= 6; i++) F(white, 3.1, 3.87 * i, 2.2, 0.5, 0.62, 4.8);
    for (const i of [0.1, 4.2]) F(white, 0.8, 26.65, i, 0.87, 7.3, 0.55);
    F(white, 0.8, 30.38, 2.15, 1.03, 0.66, 4.72);
    F('#d3d1c6', -1.6, 3.84, 9, 6.2, 0.35, 9.7);
    F('#293e50', -3.04, 1.92, 9, 0.38, 3.86, 9, glass);
    F('#c1c4c0', -1.45, 0.115, 9, 3.42, 0.23, 9.1);
    F('#c4c7c1', -2.73, 2.89, 9, 0.15, 0.11, 8.9);
    for (const side of [-1, 1]) F('#dde4e6', -2.66, 1.46, 9 + side * 0.32, 0.15, 0.71, 0.09);
    for (let k = 0; k < 5; k++) F(white, -2.74, 1.86, 5 + 2 * k, 0.15, 3.72, 0.1);
    board(
      id,
      `${id.slice(1)} 号 教 学 楼`,
      at(f(1.53, 13.67), 16.44),
      at(f(1.53, 4.35), 16.44),
      0.8,
      '#a73730',
      '#fff4d9',
    );
    if (id === 't9') {
      // Recessed three-storey entrance and roof terrace between the high wings.
      F(white, -11.72, 17.42, 6.68, 8.12, 11.61, 15.35);
      F('#a7a69b', -11.72, 23.22, 6.68, 8.2, 0.14, 15.35);
      for (let k = 3; k < 6; k++) {
        const y = 3.87 * k + 2.03;
        F('#34495a', -7.61, y, 6.68, 0.17, 2.23, 14.77, glass);
        for (let j = 0; j < 10; j++) F('#a5acb1', -7.49, y, 0.4 + j * 1.48, 0.094, 2.2, 0.066);
        F('#ebe7db', -7.49, y - 1.28, 6.68, 0.28, 0.24, 15);
      }
      F('#c5c0b0', -6.22, 11.67, 6.68, 2.04, 0.13, 14.7);
      for (let j = 0; j <= 12; j++) F('#696b6b', -5.28, 12.21, -0.93 + j * 1.25, 0.084, 1.2, 0.079);
      for (const h of [11.83, 12.34, 12.82]) F('#676e70', -5.28, h, 6.58, 0.104, 0.08, 15);
      for (const s of [-1, 1]) F(white, -5, 23.45, 2.1 + s * 2.05, 10, 0.56, 0.56);
      F(blue, -7.61, 26.76, 6.6, 0.64, 1.05, 15.7);
      for (const v of [-0.77, 4.32, 9.39, 13.83]) F(white, -7.6, 24.76, v, 0.45, 3.25, 0.45);
      // Fine joints keep the entrance paving readable at pedestrian height.
      F('#d6d3ca', 6, 0.021, 6, 20.36, 0.05, 20);
      for (let j = 0; j <= 8; j++) {
        F('#ab8378', -4 + 2.5 * j, 0.056, 6, 0.115, 0.016, 20);
        F('#ab8378', 6, 0.056, -4 + 2.5 * j, 20, 0.016, 0.115);
      }
      for (const v of [-5.21, 17.17]) {
        F('#beb7a5', 8, 0.16, v, 13.5, 0.34, 1.67);
        F('#597a3c', 8, 0.54, v, 13.24, 0.57, 1.49);
      }
      for (const [u, v, col] of [
        [4.7, 14.33, '#39485a'],
        [10, 14.33, '#edefeb'],
        [9.3, -2.36, '#465663'],
      ]) {
        F('#333b41', u, 0.35, v, 4.38, 0.41, 1.75);
        F(col, u, 0.69, v, 4.46, 0.47, 1.82);
        F('#263644', u - 0.1, 1.09, v, 2.65, 0.48, 1.67, glass);
        F(col, u - 0.15, 1.37, v, 2.32, 0.13, 1.63);
        for (const a of [-1.38, 1.38])
          for (const b of [-0.86, 0.86]) F('#232d33', u + a, 0.37, v + b, 0.63, 0.62, 0.23);
        for (const b of [-0.58, 0.58]) F('#fff1cc', u + 2.24, 0.67, v + b, 0.07, 0.17, 0.36);
      }
    }
  }
  function sector(id, color, point, r1, r2, a, b, h1, h2 = h1, n = 48) {
    for (let i = 0; i < n; i++) {
      const t = a + ((b - a) * i) / n,
        s = a + ((b - a) * (i + 1)) / n;
      const A = at(point(r1, t), h1),
        B = at(point(r1, s), h1),
        C = at(point(r2, s), h2),
        E = at(point(r2, t), h2);
      surface(id, color, r1 === 0 ? [A, C, E] : [A, B, C, E]);
    }
  }
  function rails(point, r, a, b, y, n, light = false) {
    const color = light ? '#e0e4dd' : '#686d65';
    for (let j = 0; j <= n; j++) {
      const p = point(r, a + ((b - a) * j) / n),
        q = point(r, a + ((b - a) * (j + 1)) / n);
      cylinder(color, p[0], y + 0.52, p[1], 0.056, 1.05);
      if (j < n) for (const h of [0.35, 1]) span(at(p, y + h), at(q, y + h), color, 0.07);
    }
  }
  for (const [x, z, rx, rz, h, angle, id] of D.domes) {
    const R = angle * DEG,
      f = local(x, z, R),
      F = blockAt(x, z, R, 8),
      base = 8,
      upper = base + h,
      point = (r, a) => f(Math.cos(a) * rx * r, Math.sin(a) * rz * r);
    const arc = (c, r, s, y, t = y) => sector(id, c, point, r, s, 0, 2 * PI, y, t, 96);
    arc('#435159', 0.79, 0.79, base - 0.9, base + 5.35);
    arc(white, 0.83, 0.83, base + 4.35, base + 5.33);
    arc('#e2e2d8', 0.78, 1, base + 5.32);
    arc(white, 1, 1, base + 4.61, base + 5.32);
    arc('#adb3b0', 0.79, 1, base + 4.61);
    arc('#435259', 0.742, 0.75, base + 5.32, base + 8.8);
    arc(white, 0.766, 0.765, base + 7.9, base + 8.76);
    arc('#344a53', 0.78, 0.903, base + 8.76, upper);
    for (let k = 0; k < 4; k++) {
      const r = 0.78 + k * 0.03075,
        y = base + 8.76 + (k * (h - 8.76)) / 4;
      arc(k % 2 ? '#465f69' : '#374f5b', r + 0.002, r + 0.03275, y, y + (h - 8.76) / 4 - 0.15);
      arc('#243c47', r, r + 0.003, y, y + 0.14);
    }
    for (let i = 0; i < 96; i++) {
      const t = (2 * PI * i) / 96;
      span(at(point(0.783, t), base + 8.76), at(point(0.907, t), upper), '#213a43', 0.115);
      if (i % 3 === 0) {
        const [a, b] = point(0.955, t);
        cylinder(white, a, base + 2.32, b, 0.38, 4.8);
        span(at(point(0.752, t), base + 5.28), at(point(0.752, t), base + 8.61), white, 0.41);
        span(at(point(0.798, t), base), at(point(0.798, t), base + 4.5), stone, 0.42);
      }
    }
    rails(point, 0.99, 0, 2 * PI, base + 5.3, 112, true);
    arc('#a6b2b7', 0.895, 1.037, upper);
    arc('#d5dfe2', 1.037, 1.037, upper, upper + 1.3);
    const ry = (r) => upper + 1.27 + 4.37 * (1 - (r / 1.04) ** 2);
    for (const [a, b, col] of [
      [1.037, 0.91, '#e0e6e9'],
      [0.91, 0.75, '#d8dfe4'],
      [0.75, 0.735, '#94a6b0'],
      [0.735, 0.61, '#e7ebed'],
      [0.61, 0.43, '#dce3e8'],
      [0.43, 0.415, '#879fa9'],
      [0.415, 0.29, '#e7ecec'],
      [0.29, 0, '#e4eaed'],
    ])
      arc(col, a, b, ry(a), ry(b));
    for (let i = 0; i < 96; i++) {
      const a = (i * PI) / 48;
      for (const [s, t] of [
        [0.416, 0.75],
        [0.75, 1.032],
      ])
        span(at(point(s, a), ry(s) + 0.025), at(point(t, a), ry(t) + 0.025), '#c4cfd4', 0.073);
    }
    for (let k = -3; k <= 3; k++) {
      F('#b6c7cb', 0, ry(0) - base + 0.18, k * 2.9, 20, 0.55, 2.36);
      F('#507683', 0, ry(0) - base + 0.49, k * 2.9, 19, 0.13, 1.86, glass);
      for (let i = -3; i <= 3; i++) F(aluminium, i * 2.76, ry(0) - base + 0.59, k * 2.9, 0.12, 0.11, 2.2);
    }
    // Two tangential flights and a landing on each side of the podium.
    for (const side of [-1, 1]) {
      const G = blockAt(...f(rx * side, 0), R + PI / 2, base);
      G(white, 0, 4.99, -1.4 * side, 5, 0.67, 5.9);
      for (const dir of [-1, 1]) {
        for (let i = 0; i < 29; i++)
          G('#d8d7ce', dir * (2.7 + i * 0.49), 5.13 - i * 0.177, -2.32 * side, 0.5, 0.42, 3.31);
        for (const dz of [0.66, 3.97]) {
          const a = at(f(side * (rx + dz), dir * 2.5), base + 5.38),
            b = at(f(side * (rx + dz), dir * 16.9), base + 0.12);
          span(a, b, white, 0.33, 1.04);
          span([a[0], a[1] + 0.84, a[2]], [b[0], b[1] + 0.84, b[2]], stone, 0.113);
        }
        G(white, dir * 6.1, 1.8, -2.4 * side, 0.55, 3.6, 2.62);
      }
    }
    topByPlace[id] = ry(0) + 1;
  }
  const bridge = D.site.bridge;
  {
    const { x, z, angle, deck, road, gate } = bridge,
      f = local(x, z, angle),
      F = blockAt(x, z, angle, deck);
    const point = (u, v, h = 0) => at(f(u, v), deck + h);
    F('#babcbc', 0, -0.66, 0, 43, 1.19, 16.35);
    F('#adafaf', 0, -0.17, 0, 48, 0.33, 16.2);
    surface('cross', '#798386', [
      point(-24, -4, 0.04),
      point(-24, 4, 0.04),
      point(24, 4, 0.04),
      point(24, -4, 0.04),
    ]);
    for (let i = -23; i <= 23; i += 4) F('#efde9f', i, 0.05, 0, 2.1, 0.02, 0.12);
    // The underpass has independent asphalt and lane markings at the lower level.
    const low = road - deck;
    F('#64727b', 0, low - 0.06, 0, 23, 0.184, 64);
    for (const side of [-1, 1]) {
      F('#e4c470', side * 0.32, low + 0.045, 0, 0.12, 0.023, 64);
      F('#ebe9d6', side * 11.04, low + 0.045, 0, 0.13, 0.023, 64);
      for (let v = -28; v <= 28; v += 7) F('#eff2eb', side * 6.1, low + 0.046, v, 0.2, 0.025, 3.6);
      // Solid side returns meet the full width of the embankment at each end.
      F('#b2b9b7', side * 17.17, low + 2.89, 0, 5.62, 5.93, 14.2);
      F('#d0d4ce', side * 17.17, -0.2, 0, 5.92, 0.34, 14.41);
      F('#adb3ab', side * 12.85, low + 0.026, 0, 2.66, 0.3, 62);
      for (let j = 1; j < 14; j++) {
        const h = low + j * 0.416;
        F('#939f9e', side * 14.348, h, 0, 0.05, 0.036, 14.22);
        for (const k of [-1, 1]) F('#939f9e', side * 17.17, h, k * 7.11, 5.63, 0.036, 0.04);
      }
      // Luminaires are carried on the edges of the pedestrian bridge.
      for (const u of [-13, 12]) {
        const [px, pz] = f(u, side * 4.08);
        cylinder('#a4acad', px, deck + 3.56, pz, 0.084, 7.05);
        F('#a2acad', u, 7.06, side * 3.17, 0.11, 0.14, 1.49);
        F('#f4f5eb', u, 6.99, side * 2.44, 0.42, 0.23, 0.83);
      }
    }
    // Static contact shade underneath the deck, including the lane paint.
    F('#46505a', 0, low + 0.043, 0.9, 22.95, 0.018, 9.1);
    for (const k of [-1, 1]) F('#56616c', 0, low + 0.043, 0.9 + k * 4.88, 22.95, 0.018, 0.69);
    for (const u of bridge.piers) {
      for (const v of [-2.3, 2.3]) {
        const [px, pz] = f(u, v);
        cylinder('#c2c4c1', px, road + 2.45, pz, 0.55, 5.05);
        cylinder('#a5a6a0', px, road + 0.31, pz, 0.75, 0.64);
      }
      F('#b2b4af', u, -1.48, 0, 1.36, 0.85, 7.5);
    }
    for (const side of [-1, 1]) {
      F('#b9bcb7', side * 18.92, -3.24, 0, 1.6, 6.32, 9.4);
      for (let k = 0; k < 14; k++) F('#969fa1', side * 18.08, -6.05 + k * 0.39, 0, 0.1, 0.043, 9.32);
      const v = side * 7.97;
      F('#d5d0c5', 0, 0.054, side * 5.74, 48, 0.16, 4.55);
      for (let i = -21; i <= 21; i += 2) F('#f2f3ef', i, 0.52, side * 3.54, 0.08, 0.86, 0.11);
      for (const h of [0.38, 0.95]) F('#e9eeee', 0, h, side * 3.54, 42, 0.065, 0.074);
      F('#e1ddcd', 0, 0.088, side * 3.29, 47.7, 0.13, 0.89);
      F('#9ea6a4', 0, -1.68, side * 4.21, 36.65, 0.11, 0.15);
      F('#b9c1c0', 0, 0.16, side * 4.15, 36.65, 0.1, 0.16);
      for (const y of [0.14, 1.13]) F('#e8e9e4', 0, y, v, 47.6, 0.25, 0.38);
      for (let j = -14; j <= 14; j++) {
        F('#dbdcd6', j * 1.66, 0.65, v, 0.21, 1.05, 0.31);
        F(white, j * 1.66, 1.22, v, 0.3, 0.16, 0.38);
      }
      board(
        'cross',
        '湖南理工大学',
        point(-14.35 * side, 8.225 * side, -1.65),
        point(14.35 * side, 8.225 * side, -1.65),
        1.79,
        '#171663',
        '#fbfaf5',
        true,
      );
      for (let i = -16; i <= 16; i += 8) F('#b9b8b2', i, -0.53, v, 0.12, 0.8, 0.32);
      // The median fence breaks at the bridge piers.
      for (let k = 6; k < 34; k += 2.5) {
        F('#cf983f', 0, -5.53, side * k, 0.14, 1.11, 0.17);
        F('#e1bb5d', 0, -5.07, side * (k + 1.25), 0.13, 0.13, 2.54);
        F('#d7a74d', 0, -5.79, side * (k + 1.25), 0.12, 0.12, 2.54);
        for (let j = 1; j <= 6; j++) F('#e3b959', 0, -5.43, side * (k + j * 0.36), 0.055, 0.77, 0.055);
      }
    }
    const [gx, gz, ga] = gate,
      G = blockAt(gx, gz, ga, deck),
      g = local(gx, gz, ga);
    // Historical building record: 13.50 m high, 8 / 3.5 m clear openings.
    // Successively wider apertures form the stepped stone reveals on both faces.
    for (const v of [0, -8.55, 8.55]) {
      const top = v ? 10.42 : 13.5,
        clear = v ? 7.63 : 10.31,
        radius = v ? 1.75 : 4;
      const ring = (u, depth, i, col) => {
        const opening = radius + i * 0.245,
          lintel = clear + i * 0.29;
        for (const s of [-1, 1]) {
          const limit = v ? (s * v < 0 ? 2.92 : 4.45) : 5.63;
          G(col, u, lintel / 2 - 0.12, v + (s * (opening + limit)) / 2, depth, lintel + 0.24, limit - opening);
        }
        const offset = v ? Math.sign(v) * 0.765 : 0,
          width = v ? 7.37 : 11.26;
        G(col, u, (top + lintel) / 2, v + offset, depth, top - lintel, width);
      };
      ring(0, 2.82, 0, '#a79a87');
      for (const s of [-1, 1]) {
        for (let i = 1; i <= 3; i++)
          ring(s * (1.295 + 0.23 * i), 0.23, i, ['', '#baaa92', '#cbbfa9', '#d3c6b1'][i]);
        const q = (dv, h) => at(g(2.108 * s, v + dv), deck + h);
        for (const side of [-1, 1]) {
          const end = v ? (v * side < 0 ? 2.91 : 4.43) : 5.62;
          for (let y = 0.6; y < clear + 0.86; y += 0.69)
            span(q(side * (radius + 0.74), y), q(side * end, y), '#a49984', 0.019);
        }
        if (!v)
          board('hope', '希望门', q(2.18 * s, 11.57), q(-2.18 * s, 11.57), 1.56, '#d3c6b1', '#f6be45', true);
      }
      const off = v ? Math.sign(v) * 0.765 : 0,
        half = v ? 3.685 : 5.63;
      surface(
        'hope',
        '#958f82',
        [-1, 1].flatMap((s) => [
          at(g(2.11 * s, v + off - half * s), deck + top + 0.01),
          at(g(2.11 * s, v + off + half * s), deck + top + 0.01),
        ]),
      );
      const end = v ? 9 : 18,
        width = v ? 1.67 : 3.87;
      for (const sign of [-1, 1]) {
        G('#f5c04a', (end + 2.4) / 2, 0.081, v + sign * width, end - 2.4, 0.014, 0.095);
        for (let start = 2.4 - 2 * width; start < end; start += 2.05) {
          const a = Math.max(start, 2.4),
            b = Math.min(start + 2 * width, end);
          const mark = (u) => at(g(u, v + sign * (u - start - width)), deck + 0.09);
          if (b > a) span(mark(a), mark(b), '#f6c555', 0.08, 0.016);
        }
      }
    }
    for (const s of [-1, 1]) {
      G('#d3c6b1', 0, 11.96, 6.19 * s, 4.21, 3.08, 1.12);
      G('#c3b69e', 0, 1.04, 17 * s, 2, 2.3, 8);
      for (let j = 0; j < 8; j++) {
        const [px, pz] = g(1.6, (13.6 + j) * s);
        instance(ballG, plain, '#497340', px, deck + 0.61, pz, 0.91, 0.8, 0.72);
      }
      const [px, pz] = g(7, 12.7 * s);
      cylinder('#e7edf0', px, deck + 4.1, pz, 0.116, 8.2);
      for (let j = 0; j < 5; j++) {
        const a = j * PI * 0.4,
          u = 7 + 0.85 * Math.cos(a),
          v = s * 12.7 + 0.85 * Math.sin(a);
        span(at(g(7, s * 12.7), deck + 7.25), at(g(u, v), deck + 8.45), '#d2dee3', 0.088);
        G('#ffedb4', u, 8.51, v, 0.34, 0.42, 0.34, warm);
        cylinder('#35769f', px, deck + 6.94 + j * 0.12, pz, 0.145, 0.06);
      }
    }
    G('#733732', 1.03, 1.35, -16.95, 0.12, 1.43, 7.73);
    board(
      'hope',
      '湖南理工大学',
      at(g(1.12, -13.12), deck + 1.33),
      at(g(1.12, -20.78), deck + 1.33),
      0.72,
      '#89352b',
      '#f6ce74',
      true,
    );
    board(
      'hope',
      '南湖学院',
      at(g(1.12, -14.4), deck + 0.67),
      at(g(1.12, -19.5), deck + 0.67),
      0.65,
      '#89352b',
      '#f6ce74',
      true,
    );
    topByPlace.cross = deck + 1.2;
    topByPlace.hope = deck + 13.5;
  }
  // North court. Follow the surveyed wing corners; the centre portico faces the bridge.
  {
    const id = 'north',
      base = 13.1,
      a = -0.21,
      f = local(648, -717, a),
      F = blockAt(648, -717, a, base),
      pt = (x, v, h) => at(f(x, v), base + h),
      ivory = '#ecebe2',
      navy = '#305875';
    for (const [key, , , style, p] of D.buildings) {
      if (key !== id || style !== 'northMain') continue;
      roof(id, p, base + 18.87, '#9fa8a3');
      for (let i = 0; i < p.length; i++) {
        const b = p[i],
          c = p[(i + 1) % p.length],
          len = Math.hypot(c[0] - b[0], c[1] - b[1]),
          side = local(...b, Math.atan2(c[1] - b[1], c[0] - b[0])),
          q = (u, y, v = 0) => at(side(u, v), base + y);
        surface(id, ivory, [q(0, -1), q(len, -1), q(len, 18.87), q(0, 18.87)]);
        span(q(0, 18.92), q(len, 18.92), ivory, 0.49, 0.43);
        if (len < 4) continue;
        for (let j = 0; j < 5; j++) {
          const h = 1 + j * 3.57,
            w = len - 0.97,
            n = Math.ceil(w / 1.55);
          span(q(0.46, h + 0.99, -0.07), q(len - 0.46, h + 0.99, -0.07), navy, 0.12, 2.03);
          span(q(0, h - 0.03, -0.2), q(len, h - 0.03, -0.2), white, 0.59, 0.24);
          span(q(0.46, h + 1.56, -0.16), q(len - 0.46, h + 1.56, -0.16), '#a1bbbf', 0.06, 0.08);
          for (let k = 0; k <= n; k++)
            span(
              q(0.47 + (w * k) / n, h, -0.18),
              q(0.47 + (w * k) / n, h + 2, -0.18),
              aluminium,
              k % 3 ? 0.071 : 0.2,
            );
        }
      }
    }
    F('#225070', -8.42, 10, 0, 2.6, 20, 13.65, glass);
    for (let v = -6; v <= 6; v += 1.2) F('#7097a9', -9.78, 10, v, 0.14, 20, 0.068);
    for (let j = 1; j <= 11; j++) F('#729ba9', -9.79, j * 1.74, 0, 0.12, 0.094, 13.6);
    for (const s of [-1, 1]) {
      F(ivory, -8.42, 11, s * 9.92, 6.1, 22, 6.5);
      F(navy, -11.51, 9.65, s * 9.92, 0.16, 17.31, 1.45, glass);
      for (let j = 0; j < 4; j++) F(white, -8.42, 20.38 + j * 0.87, s * 9.92, 7.32, 0.39, 7.85);
      for (let j = 0; j < 5; j++) F(white, -11.69, 1.21 + j * 3.55, s * 9.92, 0.34, 0.21, 4.45);
    }
    const front = (t, y) => pt(-10.2 - 6.26 * Math.cos(t), 10.2 * Math.sin(t), y);
    for (const h of [3.96, 7.82]) {
      const loop = [];
      for (let i = 0; i <= 32; i++) {
        const t = PI * (i / 32 - 0.5),
          b = front(t, h);
        loop.push([b[0], b[2]]);
        if (i) {
          span(front(t - PI / 32, h), b, ivory, 0.54, 0.76);
          span(front(t - PI / 32, h + 0.38), front(t, h + 0.38), '#a19e91', 0.64, 0.1);
        }
        if (i % 4 === 2) cylinder(ivory, b[0], base + h / 2, b[2], 0.34, h);
      }
      roof(id, loop, base + h + 0.34, '#aaa99c');
    }
    for (const s of [-1, 1])
      for (let j = 0; j < 12; j++) {
        const [x, z] = f(-17 - j * 1.26, s * 12);
        instance(ballG, plain, '#537b41', x, base + 0.63, z, 1, 0.84, 0.95);
      }
    F('#6c382f', -24.5, 0.86, 0, 1.02, 1.78, 10.23);
    board(id, '湖南理工大学', pt(-25.04, -5, 0.36), pt(-25.04, 5, 0.36), 1.24, '#71372b', '#f3cc69', true);
    const [x, z] = f(-22, 0);
    cylinder(aluminium, x, base + 8, z, 0.081, 16);
    F('#c52627', -22, 15.21, 1.39, 0.062, 1.61, 2.77);
    topByPlace.north = base + 23.3;
  }
  const circular = (x, z) => (r, a) => [x + Math.cos(a) * r, z + Math.sin(a) * r];
  // The flower disc really sits above the lake, separated from the seating by open water.
  {
    const id = 'stage',
      f = circular(346, -266),
      arc = (c, r, s, y, h = y, a = -124, b = 4, n = 64) => sector(id, c, f, r, s, a * DEG, b * DEG, y, h, n);
    const y = 1.45;
    arc('#ae9481', 9, 9, 0.28, y, 0, 360);
    arc('#e7c7b4', 0, 9, y, y, 0, 360);
    arc('#a5514a', 8.15, 8.47, y + 0.026, y + 0.026, 0, 360);
    for (let i = 0; i < 8; i++) {
      const t = (i * PI) / 4;
      const pt = (r, a) => at(f(r, t + a), y + 0.038);
      for (const side of [-1, 1]) {
        surface(id, '#b65b58', [pt(7.72, 0), pt(3.61, side * 0.435), pt(3.41, side * 0.346), pt(6.62, 0)]);
        surface(id, '#b65b58', [
          pt(3.61, side * 0.435),
          pt(1.39, side * 0.14),
          pt(1.65, 0),
          pt(3.41, side * 0.346),
        ]);
      }
    }
    arc('#994b48', 0, 1.75, y + 0.042, y + 0.042, 0, 360);
    rails(f, 8.86, (-60 + 13) * DEG, (300 - 13) * DEG, y, 33);
    arc('#d9d1c3', 12.7, 12.7, 0.97, 1.47);
    arc('#dedbd2', 12.7, 15.5, 1.47);
    for (let j = 0; j < 10; j++) {
      const r = 15.5 + j * 0.87,
        h = 1.47 + j * 0.31;
      arc('#a39c90', r, r, h, h + 0.31);
      arc(j % 2 ? '#e0d9cf' : '#d2ccc1', r, r + 0.87, h + 0.31);
    }
    arc('#dedbd2', 24.2, 28, 4.57, 4.72);
    arc('#a9a69f', 24.2, 24.2, 0.35, 4.57);
    arc('#b8b3a9', 28, 28, -0.26, 4.72);
    for (const a of [-124, 4]) {
      const p = (r, h) => at(f(r, a * DEG), h);
      surface(id, stone, [p(24.2, 0), p(24.2, 4.57), p(28, 4.72), p(28, 0)]);
      surface(id, stone, [p(12.7, 0.98), p(12.7, 1.47), p(15.5, 1.47), p(15.5, 0.98)]);
    }
    for (const t of [-124, 4])
      for (let j = 0; j < 10; j++) {
        const r = 15.5 + j * 0.87;
        surface(id, stone, [
          at(f(r, t * DEG), 0),
          at(f(r, t * DEG), 1.78 + j * 0.31),
          at(f(r + 0.87, t * DEG), 1.78 + j * 0.31),
          at(f(r + 0.87, t * DEG), 0),
        ]);
      }
    rails(f, 12.77, -124 * DEG, -69 * DEG, 1.47, 13);
    rails(f, 12.77, -51 * DEG, 4 * DEG, 1.47, 13);
    const A = blockAt(346, -266, -60 * DEG, 0);
    A('#d6cbbb', 10.57, 1.285, 0, 5.2, 0.34, 3.98);
    for (const s of [-1, 1]) A('#777263', 10.74, 2.37, s * 1.79, 4.52, 0.09, 0.1);
    for (let a = -122; a <= 4; a += 7) {
      const [x, z] = f(13.5, a * DEG);
      cylinder('#99968d', x, 0.5, z, 0.22, 1.91);
    }
    for (const a of [-113, -86, -34, -7]) {
      const [x, z] = f(18.9, a * DEG),
        G = blockAt(x, z, a * DEG, 2.83);
      G('#ab9a88', 0, 0.24, 0, 5.2, 1.69, 1.76, plain, 0, 0.32);
      G('#767f47', 0, 1.21, 0, 5.36, 0.83, 1.95, plain, 0, 0.32);
    }
    for (const a of [-92, -60, -28])
      for (let i = 0; i < 20; i++) {
        const [x, z] = f(15.51 + (i + 0.5) * 0.435, a * DEG);
        box('#dad5ce', x, 1.47 + i * 0.155, z, 0.456, 0.318, 1.79, a * DEG);
      }
    // A ruled membrane with two tension peaks and a curved free edge.
    const membrane = lambert('#fffdf3', { side: T.DoubleSide, emissive: 0x232424 });
    function sail(t, v) {
      const a = (-118 + 116 * t) * DEG,
        wave = Math.sin(PI * t),
        peaks = Math.sin(2 * PI * t) ** 4;
      const h =
        7.78 + 5.18 * wave + 4.27 * peaks * v + 0.62 * Math.cos(t * PI * 4) * (1 - v) - Math.sin(PI * v) * 1.24;
      return at(f(15.8 + v * 10.53 + 1.75 * Math.sin(PI * 3 * t) * (1 - v), a), h);
    }
    for (let i = 0; i < 56; i++) {
      for (let j = 0; j < 10; j++)
        surface(id, membrane, [
          sail(i / 56, j / 10),
          sail((i + 1) / 56, j / 10),
          sail((i + 1) / 56, (j + 1) / 10),
          sail(i / 56, (j + 1) / 10),
        ]);
      for (const v of [0, 1]) span(sail(i / 56, v), sail((i + 1) / 56, v), aluminium, 0.113);
    }
    for (const t of [0, 0.25, 0.75, 1]) {
      const a = (-118 + 116 * t) * DEG,
        tip = sail(t, 1),
        mast = at(f(27.4, a), tip[1] + 1.8);
      for (const side of [-1, 1]) span(at(f(22.8, a + side * 0.043), 4.08), mast, white, 0.155);
      for (const end of [sail(t, 0), tip, at(f(30, a), 4.42)]) span(mast, end, '#a7acac', 0.059);
      if (!t || t === 1) span(at(f(16.45, a), 1.83), sail(t, 0), white, 0.17);
    }
    topByPlace[id] = 9.4;
  }
  {
    const f = circular(465, -132),
      arc = (color, r, s, y, h = y, a = 0, b = 2 * PI) => sector('island', color, f, r, s, a, b, y, h, 84);
    arc('#a09a91', 6.5, 6.5, -0.45, 2.41);
    arc('#d9d7cd', 6.5, 15.7, 2.41);
    for (const r of [6.92, 11, 15.2]) arc('#ada79c', r, r + 0.21, 2.43);
    for (let k = 0; k < 5; k++) {
      const r = 15.7 + k * 1.42,
        y = 2.41 - k * 0.29;
      arc('#a8a69e', r, r, y, y - 0.29, 0.37, 2 * PI - 0.37);
      arc('#dfddd4', r, r + 1.42, y - 0.29, y - 0.29, 0.37, 2 * PI - 0.37);
    }
    arc('#b6b7b0', 22.8, 22.8, 0.96, 0.42, 0.37, 2 * PI - 0.37);
    box('#d6d4c9', 486.5, 2.185, -132, 13.8, 0.45, 12.42);
    for (let i = 0; i < 70; i++) {
      const t = (i * PI) / 35,
        [x, z] = f(22.28, t);
      cylinder('#8b8e87', x, 0.16, z, 0.168, 1.3);
      if (i % 3 === 0) span(at(f(7.31, t), 2.426), at(f(15.62, t), 2.426), '#b2b2ac', 0.064, 0.025);
    }
    rails(f, 6.58, 0, 2 * PI, 2.41, 29);
    rails(f, 22.46, 0.39, 2 * PI - 0.39, 0.96, 58);
    for (const s of [-1, 1]) {
      for (let i = 0; i < 10; i++)
        box('#d8d7cf', 481 + i * 0.673, 2.3 - i * 0.145, -132 + s * 6.39, 0.69, 0.32, 2.4);
      for (const i of [0, 1, 2, 3]) box('#cdc8be', 478.46, 2.58, -132 + s * (2.7 + i * 0.8), 0.96, 0.38, 0.69);
    }
    topByPlace.island = 3.35;
    for (const a of [0, PI / 2, PI, 1.5 * PI]) {
      const [x, z] = circular(550, -14)(7.4, a);
      cylinder('#7a6349', x, 6.1, z, 0.21, 2.6);
      instance(ballG, plain, '#4a8050', x, 8.6, z, 2.52, 2.59, 2.56);
    }
  }

  buildWaterfront({ at, span, surface, board, roof });
}
