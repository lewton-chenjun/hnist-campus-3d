// North-facing Yifu laboratory and the pair of L-shaped steel workshops.
// Storeys, the landing and courtyard voids share the same frame as the walking mesh.
function buildYifu() {
  const { level, angle, roof, width, depth, bridge, lobby, court, sheds } = YF;
  const F = blockAt(YF.x, YF.z, angle, level),
    deck = yifuRise(yfSteps.landing),
    floor = (roof - deck) / 5;
  const stone = '#dcc8aa',
    edge = '#f2e5ca',
    trim = '#989183',
    steel = '#c7cfd0',
    seam = '#747e82';
  topByPlace.lab = level + roof + 2.7;
  topByPlace.workshop = level + sheds.eave + sheds.pitch;
  // Local pseudo-randomness keeps tree colours and the rest of campus stable.
  let state = 417;
  function next() {
    state = (1664525 * state + 1013904223) >>> 0;
    return state / 4294967296;
  }
  function surface(name, w, h, draw, lit = false) {
    const cv = document.createElement('canvas');
    cv.width = w;
    cv.height = h;
    const lights = cv.cloneNode(),
      c = cv.getContext('2d'),
      l = lights.getContext('2d');
    const brush = (ctx) => (color, x, y, dx, dy) => {
      ctx.fillStyle = color;
      ctx.fillRect(x, y, dx, dy);
    };
    draw(brush(c), brush(l), c);
    const mat = lambert(0xffffff, { map: canvasTex(cv), side: T.DoubleSide });
    if (lit) {
      mat.emissive.set(0xffffff);
      mat.emissiveMap = canvasTex(lights);
      mat.emissiveIntensity = 0;
      facadeMats.push(mat);
    }
    return bucket('yf-' + name, mat);
  }
  // The projecting stone fins reveal narrow bronze window bays, each with a
  // shallow frame, a vent, and occasional outdoor units on the spandrels.
  const bays = surface(
    'windows',
    768,
    960,
    (r, light, c) => {
      for (let i = 0; i < 6; i++)
        for (let j = 0; j < 5; j++) {
          const x = i * 128,
            y = j * 192;
          r('#504944', x, y, 128, 192);
          r('#857f75', x + 2, y + 3, 124, 185);
          r('#595852', x + 3, y + 9, 122, 126);
          r('#30363c', x + 8, y + 12, 112, 118);
          for (let k = 0; k < 3; k++) {
            let a = x + 10 + k * 37;
            r(next() < 0.32 ? '#66696a' : '#424d54', a, y + 15, 34, 111);
            r('#b6cfdb43', a, y + 16, 34, 33);
            if (next() < 0.23) r('#dfd5bf75', a, y + 54, 33, 72);
            if (next() < 0.39) light('#f3c183', a, y + 15, 33, 111);
            r('#c3c0b5', a - 2, y + 15, 2, 114);
          }
          r('#bbb6a9', x + 8, y + 50, 112, 3);
          r('#a29b8e', x + 6, y + 129, 116, 4);
          r('#373734', x, y + 134, 128, 7);
          r('#898579', x + 8, y + 143, 112, 44);
          if (next() < 0.54) {
            r('#cbc8bd', x + 26, y + 142, 76, 43);
            for (let m = 0; m < 7; m++) r('#969593', x + 28, y + 146 + 5 * m, 72, 1.6);
            if (next() < 0.48) {
              r('#ebe8df', x + 38, y + 142, 53, 41);
              c.fillStyle = '#74777a';
              c.beginPath();
              c.arc(x + 68, y + 162, 16, 0, 2 * PI);
              c.fill();
              for (let m = 0; m < 6; m++) r('#ced1cf88', x + 52, y + 149 + 5 * m, 32, 1);
            }
          }
          r('#312e2a4f', x, y, 40, 192);
          r('#312e2a3a', x + 86, y, 42, 192);
        }
    },
    true,
  );
  const glazing = surface(
    'glass',
    1024,
    768,
    (r, light, c) => {
      const sky = c.createLinearGradient(0, 0, 0, 768);
      sky.addColorStop(0, '#416380');
      sky.addColorStop(0.4, '#25435b');
      sky.addColorStop(0.75, '#1c394d');
      sky.addColorStop(1, '#203443');
      r(sky, 0, 0, 1024, 768);
      // Muted bands of reflected trees, sky and nearby buildings behind the grid.
      for (let i = 0; i < 36; i++) {
        const a = i * 31 - 20,
          b = 275 + 125 * Math.cos(i * 0.57) + next() * 65;
        r('#adc9d621', a, b, 29, 155);
        r('#a0b7bf22', a + 5, b, 6, 148);
        for (let k = 0; k < 9; k++) r('#071b292f', a, b + k * 17, 29, 7);
        for (let k = 0; k < 10; k++) {
          c.fillStyle = next() > 0.5 ? '#102f3688' : '#193d4277';
          c.beginPath();
          c.arc(a + next() * 32, 450 + next() * 290, 18 + next() * 38, 0, 2 * PI);
          c.fill();
        }
      }
      for (let i = 0; i < 16; i++)
        for (let j = 0; j < 12; j++) {
          const x = i * 64,
            y = j * 64;
          r(next() < 0.45 ? '#07152a38' : '#aac8e018', x, y, 64, 64);
          if (next() < 0.045) r('#88bad6bb', x, y, 64, 64);
          if (next() < 0.13) light('#c29c69', x + 2, y + 2, 60, 60);
          r('#152f3f', x, y, 64, 2.5);
          r('#142c3d', x, y, 2.5, 64);
          r('#7490a255', x + 2, y + 3, 61, 1);
        }
    },
    true,
  );
  const ribbons = surface(
    'ribbon',
    512,
    192,
    (r, light) => {
      r('#374853', 0, 0, 512, 192);
      for (let i = 0; i < 8; i++) {
        const x = i * 64;
        r(i % 3 ? '#5c7079' : '#768991', x + 3, 5, 58, 181);
        r('#c7e8ee45', x + 3, 6, 58, 48);
        r('#36474d', x + 3, 120, 58, 66);
        r('#bfc8c5', x, 0, 3, 192);
        r('#bec3be', x, 58, 64, 3);
        if (next() > 0.54) light('#c49b72', x + 4, 6, 55, 170);
      }
    },
    true,
  );
  const metal = (name, bg, shade, shine) =>
    surface(name, 512, 256, (r) => {
      r(bg, 0, 0, 512, 256);
      for (let x = 0; x < 512; x += 16) {
        r(shade, x, 0, 3, 256);
        r(shine, x + 3, 0, 2, 256);
        if (x % 64 === 0) {
          r(shade, x + 1, 0, 2, 256);
          r('#283f530f', x + 4, 0, 61, 256);
        }
      }
      for (let i = 0; i < 7000; i++)
        r(next() > 0.5 ? '#232b3410' : '#ffffff10', next() * 512, next() * 256, 1, 3);
    });
  const blue = metal('blueMetal', '#528dbd', '#316590', '#9ac7e5'),
    tin = metal('cladding', '#e4e6e2', '#b9c4c6', '#fafbf8');
  const roofMat = surface('flatRoof', 512, 512, (r) => {
    r('#747475', 0, 0, 512, 512);
    for (let x = 0; x < 512; x += 64)
      for (let y = 0; y < 512; y += 128) {
        r(next() > 0.5 ? '#ada8a32e' : '#36363c1f', x + 1, y + 1, 62, 126);
        r('#3a3d4170', x, y, 2, 128);
        r('#43444b50', x, y, 64, 2);
      }
    for (let i = 0; i < 14000; i++)
      r(next() > 0.5 ? '#20202c18' : '#ffe7d61f', next() * 512, next() * 512, 2, 2);
  });
  // Bucketed triangles share a material and retain their place ID for picking.
  function patch(mat, id, p, uv) {
    const pts = p.map(([u, y, v]) => {
      const [x, z] = yifuPoint(u, v);
      return [x, level + y, z];
    });
    const order = p.length === 3 ? [0, 1, 2] : [0, 1, 2, 0, 2, 3];
    face(
      mat,
      id,
      order.map((i) => pts[i]),
      order.flatMap((i) => uv[i]),
    );
  }
  function flat(u, v, y, w, d) {
    patch(
      roofMat,
      'lab',
      [
        [u - w / 2, y, v - d / 2],
        [u - w / 2, y, v + d / 2],
        [u + w / 2, y, v + d / 2],
        [u + w / 2, y, v - d / 2],
      ],
      [
        [0, 0],
        [0, d / 12],
        [w / 12, d / 12],
        [w / 12, 0],
      ],
    );
  }
  // Local +z points through the facade into the room.
  function front(u, v, a = 0, id = 'lab') {
    const at = local(u, v, a),
      B = blockAt(...yifuPoint(u, v), angle + a, level);
    B.skin = (mat, x, y, z, w, h, du, dv, offset = 0) => {
      const [a, b] = at(x - w / 2, z),
        [c, d] = at(x + w / 2, z);
      patch(
        mat,
        id,
        [
          [a, y, b],
          [a, y + h, b],
          [c, y + h, d],
          [c, y, d],
        ],
        [
          [offset, 0],
          [offset, dv],
          [offset + du, dv],
          [offset + du, 0],
        ],
      );
    };
    return B;
  }
  function crown(B, len, y) {
    B('#989284', 0, y + 0.21, 0.14, len, 0.46, 0.24);
    B(edge, 0, y + 0.47, 0.12, len + 0.08, 0.08, 0.32);
    B('#504f4a', 0, y + 0.014, 0.44, len, 0.024, 0.42);
  }
  function fins(B, len, number, mode = 0) {
    const pitch = len / number;
    B.skin(ribbons, 0, 0.43, -0.01, len, deck - 0.43, len / 9, 1);
    B('#9b968b', 0, 0.18, 0.13, len, 0.5, 0.34);
    for (let j = 0; j <= number; j += 2)
      B('#c2b9a7', j * pitch - len / 2, deck / 2, -0.025, 0.27, deck, 0.32);
    B('#a39c8e', 0, deck - 0.28, -0.025, len, 0.55, 0.38);
    B.skin(bays, 0, deck, -0.01, len, roof - deck, number / 6, 1, 0);
    for (let i = 0; i <= number; i++) {
      const distance = mode === 1 ? i : number - i;
      if (mode && distance < 2) continue;
      const bottom = mode === -1 && distance > number - 5 ? deck + floor * 2 : deck;
      const top = mode === 1 && distance > number - 5 ? roof - floor * 2 : roof;
      const x = (i - number / 2) * pitch,
        band = pitch * 0.56;
      B(stone, x, (bottom + top) / 2, -0.225, band, top - bottom + 0.08, 0.61);
      B('#e8d6b8', x - band / 2 + 0.035, (bottom + top) / 2, -0.54, 0.058, top - bottom, 0.04);
      B('#af9c86', x + band / 2 - 0.053, (bottom + top) / 2, -0.54, 0.072, top - bottom, 0.04);
    }
    if (mode) {
      // Viewed from the north, the east outer corner is glazed at the top,
      // the west corner on the two floors above the plinth.
      const inner = -mode * (len / 2 - pitch),
        outer = mode * (len / 2 - 2.5 * pitch);
      B.skin(glazing, inner, deck, -0.565, pitch * 2, roof - deck, 4 / 16, 1);
      B.skin(
        glazing,
        outer,
        mode === 1 ? roof - floor * 2 : deck,
        -0.565,
        pitch * 5,
        2 * floor,
        9 / 16,
        5 / 12,
        0.31,
      );
      // Close the side reveals of the projecting curtain-wall panels.
      for (const sign of [-1, 1]) {
        B('#304551', inner + sign * (pitch - 0.035), (deck + roof) / 2, -0.282, 0.07, roof - deck, 0.56);
        B(
          '#304551',
          outer + sign * (2.5 * pitch - 0.035),
          mode === 1 ? roof - floor : deck + floor,
          -0.282,
          0.07,
          2 * floor,
          0.56,
        );
      }
      B('#a3a295', inner, deck - 0.07, -0.28, pitch * 2, 0.15, 0.6);
      B('#737874', outer, (mode === 1 ? roof - floor * 2 : deck) - 0.048, -0.28, pitch * 5, 0.1, 0.62);
    }
    B('#bfb3a0', 0, roof + 0.04, -0.2, len + 0.23, 0.15, 0.76);
    crown(B, len, roof);
  }
  function innerWall(B, len) {
    B('#c9bda5', 0, roof / 2, 0.15, len, roof, 0.26);
    for (let j = 0; j < 6; j++) {
      const y = j === 0 ? 0 : deck + (j - 1) * floor;
      B.skin(ribbons, 0, y + 0.94, -0.015, len, 2.35, len / 9, 1, j / 6);
      B('#e0d8c7', 0, y + 0.87, -0.12, len, 0.16, 0.36);
      B('#aba08c', 0, y + 3.46, -0.12, len, 0.2, 0.36);
    }
    const n = Math.round(len / 4);
    for (let k = 0; k <= n; k++) B('#e2d7c2', len * (k / n - 0.5), roof / 2, -0.1, 0.38, roof, 0.28);
    crown(B, len, roof);
  }
  for (const u of YF.wings) {
    const side = Math.sign(u),
      v = depth / 2,
      [cw, cd] = court,
      band = (depth - cd) / 2,
      end = (width - cw) / 2;
    // Four independent roof strips and continuous inner elevations. There is no
    // roof, picking geometry or collision polygon spanning either courtyard.
    for (const s of [-1, 1]) {
      flat(u, v + (s * (depth - band)) / 2, roof, width, band);
      flat(u + (s * (width - end)) / 2, v, roof, end, cd);
      innerWall(front(u, v + (s * cd) / 2, s > 0 ? 0 : PI), cw);
      innerWall(front(u + (s * cw) / 2, v, (-s * PI) / 2), cd);
      fins(front(u + (s * width) / 2, v, (s * PI) / 2), depth, 15);
    }
    fins(front(u, 0), width, 17, side);
    fins(front(u, depth, PI), width, 17);
    // Small roof access block on the front bar and vent stacks towards the rear.
    F('#d8cbb1', u - side * 1.7, roof + 1.42, 6, 5.45, 2.84, 4.8);
    F('#a39b89', u - side * 1.7, roof + 2.9, 6, 5.84, 0.17, 5.16);
    F('#665f54', u - side * 1.7, roof + 1.1, 3.56, 1.55, 2.2, 0.1);
    for (const x of [-13, 10, 14]) {
      F('#c5bca9', u + x, roof + 0.44, 35.8, 1.6, 0.88, 1.3);
      F('#666b6e', u + x, roof + 0.94, 35.8, 1.83, 0.14, 1.56);
    }
    for (const s of [-1, 1]) {
      F('#d5cdbc', u + 5 * s, 0.135, v + 3 * s, 6.6, 0.27, 5.3);
      F('#76904d', u + 5 * s, 0.27, v + 3 * s, 6.2, 0.13, 4.9);
      F('#9a7355', u + 5 * s, 0.5, v + 6.05 * s, 3.8, 0.21, 0.52);
    }
  }
  // The glazed five-storey link is set back from the main fronts. The rear
  // low wing is the single-storey part behind it.
  const link = front(0, lobby),
    rear = front(0, lobby + 8, PI);
  link.skin(glazing, 0, deck + 3.05, -0.14, 32.3, bridge - deck - 3.05, 1.38, 9 / 12);
  rear.skin(glazing, 0, deck, -0.02, 32.3, bridge - deck, 1.38, 1);
  flat(0, lobby + 4, bridge, 32.3, 8);
  flat(0, (lobby + 8 + depth) / 2, deck, 32.3, depth - lobby - 8);
  const back = front(0, depth, PI);
  back.skin(ribbons, 0, 0, 0, 32.3, deck, 4, 1);
  for (let i = -4; i <= 4; i++) back(stone, 3.95 * i, deck / 2, -0.06, 0.42, deck, 0.32);
  crown(back, 32.3, deck);
  link('#2d424c', 0, bridge, -0.11, 32.3, 0.21, 0.35);
  for (let i = -2; i <= 2; i++) link('#ede8d9', i * 5.2, bridge + 1.38, 0.53, 0.28, 2.76, 0.3);
  const ring = new T.TorusGeometry(3.54, 0.103, 8, 64);
  for (const side of [-1, 1]) {
    const [x, z] = yifuPoint(side * 2.2, lobby - 0.4);
    instance(ring, plain, '#d2bd91', x, level + 14.15, z, 1, 1, 1, angle);
  }
  for (const dy of [-0.46, -0.16, 0.16, 0.46])
    link('#ccb992', 0, 14.15 + dy, -0.445, 10.85, 0.061, 0.095);
  for (let i = 0; i < 3; i++) link('#d5c39c', 0, 17.12 + i * 0.22, -0.415, 7.96 - i * 0.7, 0.061, 0.088);
  link.skin(ribbons, 0, deck, 0, 32.3, 3.12, 3, 1);
  link.skin(ribbons, 0, 0, 0.08, 32.3, deck, 3, 1);
  link('#46474a', 0, deck * 0.44, 0.02, 31.8, deck * 0.9, 0.32);
  for (const side of [-1, 1]) {
    link('#b8ced2', side * 8.79, deck + 1.27, -0.115, 5, 2.54, 0.28, glass);
    link(stone, side * 5.7, deck + 1.48, -0.265, 1.08, 2.96, 0.55);
    link('#bbb9ab', side * 14.62, deck + 1.53, -1.52, 3.03, 3.06, 3.03);
    link('#726e62', side * 14.62, deck + 3.12, -1.52, 3.5, 0.19, 3.53);
    for (let i = -4; i <= 4; i++)
      link('#908679', side * 14.62 + i * 0.29, deck + 1.49, -3.06, 0.075, 2.98, 0.1);
    for (const u of [7.56, 15.4]) link('#a39a8f', side * u, deck / 2, -4.55, 0.54, deck, 0.69);
    for (const u of [3.53, 4.12]) link(edge, side * u, deck + 1.22, -0.36, 0.29, 2.44, 0.48);
  }
  link('#766757', 0, deck + 2.7, -0.84, 8.42, 0.34, 1.94);
  link('#e0dbcc', 0, deck + 2.48, -1.55, 8.11, 0.13, 0.54);
  link.skin(glazing, 0, deck, -0.38, 6.8, 2.49, 4 / 16, 2 / 12, 0.37);
  for (let j = -3; j <= 3; j++) link(steel, j * 1.1, deck + 1.21, -0.415, 0.065, 2.42, 0.08);
  link('#d3cec2', 0, deck - 0.24, (yfSteps.landing - lobby) / 2, 32.3, 0.48, lobby - yfSteps.landing);
  link('#7e7972', 0, deck - 0.56, yfSteps.landing - lobby + 0.25, 32.3, 0.22, 0.46);
  // Sloping side rails are split at the two level intermediate landings.
  function rail(x, v, y, len, dy = 0, across = false) {
    const n = Math.ceil(len / 1.32),
      run = Math.hypot(len, dy);
    for (let j = 0; j <= n; j++) {
      const t = j / n;
      F(
        seam,
        x + (across ? t * len : 0),
        y + t * dy + 0.53,
        v + (across ? 0 : t * len),
        0.058,
        1.06,
        0.058,
      );
    }
    for (const h of [0.23, 0.45, 0.67, 1.04]) {
      const r = h === 1.04 ? 0.075 : 0.034;
      F(
        h === 1.04 ? '#e4e4d9' : steel,
        x + (across ? len / 2 : 0),
        y + h + dy / 2,
        v + (across ? 0 : len / 2),
        across ? run : r,
        r,
        across ? r : run,
        plain,
        across ? 0 : -Math.atan2(dy, len),
      );
    }
  }
  const { runs, centers, widths, tread, rise, landing } = yfSteps;
  for (let i = 0; i < 2; i++) {
    const u = centers[i],
      w = widths[i];
    let y = 0;
    for (let k = 0; k < runs.length; k++) {
      const [start, count] = runs[k],
        stop = start + count * tread,
        end = runs[k + 1]?.[0] ?? landing;
      for (let j = 0; j < count; j++) {
        const v = start + j * tread,
          h = y + (j + 1) * rise;
        F('#a4a29b', u, h / 2 - 0.055, v + tread / 2, w, h + 0.1, tread + 0.004);
        F('#e3dfd5', u, h - 0.024, v + tread / 2, w + 0.032, 0.048, tread + 0.014);
        F('#817c72', u, h - 0.048, v - 0.006, w, 0.025, 0.018);
      }
      for (const side of [-1, 1]) {
        const x = u + side * (w / 2 - 0.065);
        rail(x, start, y + 0.12, stop - start, count * rise);
        F(
          '#e9e6dc',
          x,
          y + 0.088 + (count * rise) / 2,
          (start + stop) / 2,
          0.18,
          0.19,
          Math.hypot(stop - start, count * rise),
          plain,
          -Math.atan(rise / tread),
        );
        if (end > stop + 0.01) rail(x, stop, y + 0.12 + count * rise, end - stop);
      }
      y += count * rise;
      if (end > stop + 0.01) F('#dad6c9', u, y / 2, (end + stop) / 2, w, y, end - stop);
    }
    const x = u + ((i === 0 ? -1 : 1) * w) / 2;
    rail(i === 0 ? -16.15 : x, landing + 0.07, deck, 16.15 - Math.abs(x), 0, true);
  }
  // Sloped garden between the stair flights, with a low edging at the foot.
  const tilt = -Math.atan((deck - 0.6) / landing);
  F('#817c71', 0, deck / 2, landing / 2, 4.43, 0.32, Math.hypot(landing, deck - 0.6), plain, tilt);
  F('#83745a', 0, 0.39 + deck / 2, landing / 2, 4.2, 0.66, Math.hypot(landing, deck - 0.6), plain, tilt);
  F('#b4b4a8', 0, 0.45, -0.125, 4.4, 0.9, 0.23);
  for (let i = 0; i < 46; i++) {
    const v = 0.38 + i * 0.385,
      u = Math.sin(v * 0.51) * 0.64;
    for (let k = -1; k < 2; k++) {
      const [x, z] = yifuPoint(k * 1.16 + u * 0.5, v);
      instance(
        ballG,
        plain,
        k === 0 ? '#634448' : next() > 0.5 ? '#729447' : '#486d39',
        x,
        level + 0.91 + ((deck - 0.39) * v) / landing,
        z,
        0.83,
        0.53 + next() * 0.33,
        0.65,
        next() * PI,
      );
    }
  }
  // Steel sheds. The two gables meet on a mitred diagonal, so at each L
  // corner the blue sheets and their raised seams meet without overlap.
  const { outer, inner, front: start, rear: end, eave, pitch, ends } = sheds;
  const span = outer - inner,
    half = span / 2,
    mid = (inner + outer) / 2,
    bend = end - half;
  function shedWall(B, len, entry, doors = []) {
    B.skin(tin, 0, 0, 0, len, eave, len / 7.6, 1);
    B('#afb5b4', 0, 0.31, -0.05, len, 0.62, 0.12);
    B.skin(ribbons, 0, eave - 2.45, -0.066, len - 0.78, 1.55, len / 8, 1);
    B('#9abbd0', 0, eave - 0.26, -0.092, len + 0.1, 0.62, 0.25);
    B('#3b6d92', 0, eave + 0.025, -0.12, len + 0.2, 0.12, 0.28);
    const n = Math.max(2, Math.round(len / 3.6));
    for (let j = 0; j < n; j++) {
      const u = ((j + 0.5) * len) / n - len / 2;
      if (doors.some((x) => Math.abs(x - u) < 3.1)) continue;
      B.skin(ribbons, u, 1.45, -0.068, 1.25, 4.92, 1 / 8, 1);
      for (let k = 0; k <= 4; k++) B('#bac1bc', u, 1.45 + k * 1.23, -0.089, 1.39, 0.074, 0.09);
    }
    for (const x of doors) {
      B('#697578', x, 2.79, -0.085, 5.24, 5.58, 0.18);
      B('#aeafaa', x, 2.67, -0.19, 4.85, 5.3, 0.12);
      for (let j = 1; j < 23; j++) B('#858e8e', x, j * 0.23, -0.263, 4.87, 0.034, 0.026);
      B('#cad2d1', x, 5.68, -0.76, 5.78, 0.19, 1.65, plain, -0.06);
      B('#66879c', x, 5.57, -1.54, 5.79, 0.19, 0.11);
    }
    if (entry) {
      B('#536e7a', len * 0.35, 1.19, -0.12, 1.35, 2.38, 0.21);
      B('#f0eee6', len * 0.35, 2.54, -0.63, 1.72, 0.14, 1.43);
    }
  }
  for (let k = 0; k < 2; k++) {
    const side = k === 0 ? -1 : 1,
      tip = ends[k],
      rearStart = bend - half;
    const wall = (x, z, a, len, doors = [], entry = false) =>
      shedWall(front(side * x, z, a, 'workshop'), len, entry, doors);
    wall(mid, start, 0, span, [0], true);
    wall(outer, (start + end) / 2, (side * PI) / 2, end - start);
    wall(inner, (start + rearStart) / 2, (-side * PI) / 2, rearStart - start, [-13, 10], true);
    wall((outer + tip) / 2, end, PI, outer - tip);
    wall((inner + tip) / 2, rearStart, 0, inner - tip, k === 0 ? [2.425, 18] : [-12, 11]);
    wall(tip, bend, (-side * PI) / 2, span, [0], true);
    for (const dir of [-1, 1]) {
      const a = dir * (half + 0.26);
      const long = [
        [mid, eave + pitch, start - 0.26],
        [mid, eave + pitch, bend],
        [mid + a, eave, bend + a],
        [mid + a, eave, start - 0.26],
      ];
      const short = [
        [tip - 0.26, eave + pitch, bend],
        [mid, eave + pitch, bend],
        [mid + a, eave, bend + a],
        [tip - 0.26, eave, bend + a],
      ];
      for (const [pts, alongV] of [
        [long, true],
        [short, false],
      ]) {
        patch(
          blue,
          'workshop',
          pts.map(([x, y, v]) => [side * x, y, v]),
          pts.map(([x, y, v]) => (alongV ? [v / 9.6, x / 8] : [x / 9.6, v / 8])),
        );
      }
    }
    patch(
      blue,
      'workshop',
      [
        [side * inner, eave, start],
        [side * mid, eave + pitch, start],
        [side * outer, eave, start],
      ],
      [
        [0, 0],
        [0.81, 0.21],
        [1.62, 0],
      ],
    );
    patch(
      blue,
      'workshop',
      [
        [side * tip, eave, rearStart],
        [side * tip, eave + pitch, bend],
        [side * tip, eave, end],
      ],
      [
        [0, 0],
        [0.81, 0.21],
        [1.62, 0],
      ],
    );
    F('#b1cfe1', side * mid, eave + pitch + 0.055, (start + bend) / 2, 0.32, 0.13, bend - start + 0.69);
    F('#b1cfe1', (side * (mid + tip)) / 2, eave + pitch + 0.055, bend, mid - tip + 0.69, 0.13, 0.32);
    for (const d of [-1, 1]) {
      const a = side * (mid + (d * half) / 2);
      const b = bend + (d * half) / 2;
      const p = yifuPoint(a, b);
      box(
        '#9dbacf',
        p[0],
        level + eave + pitch / 2 + 0.064,
        p[1],
        0.22,
        0.11,
        Math.hypot(span / Math.SQRT2, pitch),
        angle - (side * PI) / 4,
        plain,
        d * Math.atan(pitch / (half * Math.SQRT2)),
      );
    }
  }
  // Hardstand, service drives, tree pits and parking paving. The site is graded
  // before this fine layer is added. The route and collision maps use the same frame.
  const cv = document.createElement('canvas');
  cv.width = 2304;
  cv.height = 972;
  const ctx = cv.getContext('2d');
  ctx.scale(cv.width / 190.8, cv.height / 81);
  ctx.translate(95.4, 9);
  function fill(color, x, v, w, d) {
    ctx.fillStyle = color;
    ctx.fillRect(x, v, w, d);
  }
  function paving(x, v, w, d, s, col) {
    fill(col, x, v, w, d);
    for (let i = 0; i < w; i += s)
      for (let j = 0; j < d; j += s) {
        fill(
          next() < 0.5 ? '#393e460c' : '#fff8ea18',
          x + i,
          v + j,
          Math.min(w - i, s - 0.065),
          Math.min(d - j, s - 0.065),
        );
      }
    for (let i = 0; i < w; i += s) fill('#6c737147', x + i, v, 0.065, d);
    for (let j = 0; j < d; j += s) fill('#6c737147', x, v + j, w, 0.065);
  }
  paving(-95.4, -9, 190.8, 81, 4.8, '#b7b8b5');
  paving(-16.4, -9, 32.8, lobby + 9, 1.04, '#d7d6d0');
  const path = new Path2D();
  path.moveTo(-71.8, -9);
  path.lineTo(-71.8, 42);
  path.arcTo(-71.8, 48.3, -65, 48.3, 6.3);
  path.lineTo(65, 48.3);
  path.arcTo(71.8, 48.3, 71.8, 42, 6.3);
  path.lineTo(71.8, -9);
  for (const [size, color] of [
    [5.64, '#8a918f'],
    [5.45, '#deded5'],
    [5, '#898f92'],
  ]) {
    ctx.strokeStyle = color;
    ctx.lineWidth = size;
    ctx.stroke(path);
  }
  for (let i = 0; i < 60000; i++)
    fill(next() > 0.5 ? '#1a252d12' : '#fffef523', next() * 191 - 95.5, next() * 81 - 9, 0.11, 0.1);
  function shade(x, v, w, d, alpha) {
    const grad = ctx.createLinearGradient(x, v, x + w, v + d);
    grad.addColorStop(0, `rgba(28,37,49,${alpha})`);
    grad.addColorStop(1, '#22283600');
    return grad;
  }
  for (const u of YF.wings) {
    const left = u - width / 2,
      right = u + width / 2,
      cx = u - court[0] / 2,
      cv = (depth - court[1]) / 2;
    fill('#899b66', left - 1.4, -8.89, width + 2.8, 8.9);
    for (let i = 0; i < 17; i++) {
      const x = left + (i * width) / 17;
      fill('#a0a889', x, -8.8, width / 17 - 0.11, 5.1);
      for (let q = 0; q < 6; q++) fill('#777e663f', x + q * 0.47, -8.8, 0.11, 5.1);
      fill('#e4e4d0', x, -8.8, 0.083, 4.7);
    }
    fill('#546b41', left, -2.4, width, 2.4);
    fill(shade(left, 0, 0, -5, 0.55), left, -5, width, 5);
    fill(shade(right, 0, 4.3, 0, 0.4), right, 0, 4.3, depth);
    fill(shade(left, 0, -4, 0, 0.24), left - 4, 0, 4, depth);
    paving(cx, cv, court[0], court[1], 1.55, '#c4c0b1');
    fill('#36404a45', cx, cv, court[0], court[1]);
    for (const s of [-1, 1]) {
      const x = u + (s * court[0]) / 2,
        z = (depth + s * court[1]) / 2;
      fill(shade(x, cv, -s * 6, 0, 0.49), Math.min(x, x - s * 6), cv, 6, court[1]);
      fill(shade(u, z, 0, -s * 6, 0.49), cx, Math.min(z, z - s * 6), court[0], 6);
    }
    for (let j = 0; j < 32; j++) {
      F(
        j % 3 === 0 ? '#526b35' : '#6c853f',
        left + 0.75 + (j * (width - 1.5)) / 31,
        0.39,
        -1.37,
        1.55,
        0.68 + next() * 0.28,
        1.27,
      );
    }
  }
  fill(shade(0, depth, 0, 7, 0.46), -64, depth, 128, 7);
  fill(shade(0, landing, 0, -6, 0.49), -16.2, landing - 6, 32.4, 6);
  fill('#27343e75', -16.2, landing, 32.4, 5.3);
  for (const s of [-1, 1]) {
    const x = s * inner;
    fill(shade(x, 0, -s * 3, 0, 0.41), Math.min(x, x - s * 3), start, 3, 54.1);
    fill(
      shade(0, bend - half, 0, -3, 0.35),
      s > 0 ? ends[1] : -inner,
      bend - half - 3,
      inner - ends[s > 0 ? 1 : 0],
      3,
    );
    for (const u of [19, 27.7, 36.4, 45.1, 53.8, 62.5]) {
      fill('#c3c5ad', u * s - 1.1, -5.25, 2.2, 2.2);
      fill('#617b45', u * s - 0.95, -5.1, 1.9, 1.9);
      const shadow = ctx.createRadialGradient(u * s + 0.9, -3.35, 0.8, u * s + 0.9, -3.35, 4.6);
      shadow.addColorStop(0, '#1527319c');
      shadow.addColorStop(1, '#20303900');
      fill(shadow, u * s - 4, -8.2, 9.7, 9.7);
    }
  }
  const pad = mesh(
    new T.PlaneGeometry(190.8, 81).rotateX(-PI / 2),
    lambert(0xffffff, { map: canvasTex(cv) }),
  );
  const [px, pz] = yifuPoint(0, 31.5);
  pad.position.set(px, level + 0.029, pz);
  pad.rotation.y = -angle;
  for (let i = -5; i <= 5; i++) {
    if (!i) continue;
    const [x, z] = yifuPoint(i * 2.76, -6.88);
    cylinder('#b7b9b3', x, level + 0.24, z, 0.25, 0.45);
    instance(ballG, plain, '#deded5', x, level + 0.47, z, 0.26, 0.21, 0.26);
  }
  for (const [u, col] of [
    [24, '#788695'],
    [-24, '#263955'],
    [-41, '#39698c'],
  ]) {
    F('#343a3c', u, 0.27, -6.48, 1.71, 0.38, 4.16);
    F(col, u, 0.67, -6.48, 1.87, 0.68, 4.29);
    F('#263c4c', u, 1.18, -6.29, 1.68, 0.52, 2.76, glass);
    F(col, u, 1.49, -6.29, 1.73, 0.11, 2.59);
    for (const side of [-1, 1]) {
      F('#9cb7bf', u + side * 0.58, 0.78, -8.64, 0.47, 0.14, 0.042);
      for (const dir of [-1, 1]) F('#242b2d', u + side * 0.9, 0.34, -6.48 + dir * 1.36, 0.18, 0.58, 0.61);
    }
  }
}
