// All lengths in metres. The paving, road graph, camera stops and structures share
// a local frame whose origin is the centre of the Yunmeng circular garden.
function buildEntranceAxis() {
  const f = axisPoint,
    F = blockAt(AX.x, AX.z, AX.angle, 0),
    base = AX.gateLevel,
    g = AX.gate,
    sign = AX.sign;
  const ivory = '#f6f1e5',
    trim = '#abbcc0',
    warmStone = '#e6d5bb',
    wine = '#754537';
  function pick(o, id) {
    o.userData.place = id;
    targets.push(o);
    return o;
  }
  function position(o, u, y, v) {
    const [x, z] = f(u, v);
    o.position.set(x, y, z);
    o.rotation.y = -AX.angle;
    return o;
  }
  function globe(u, y, v, r, h, color) {
    let [x, z] = f(u, v);
    instance(shrubGeometry, plain, color, x, y, z, r, h, r, 0.7 * u + v, 0, 0);
  }
  const shrubGeometry = new T.IcosahedronGeometry(1, 1);
  function hedge(u, v, width, depth, h, y) {
    F('#596f31', u, y + h * 0.38, v, width, h * 0.76, depth);
    const n = Math.ceil(width / 1.3),
      m = Math.ceil(depth / 1.3);
    for (let i = 0; i < n; i++)
      for (let j = 0; j < m; j++) {
        let [x, z] = f(u + ((i + 0.5) / n - 0.5) * width, v + ((j + 0.5) / m - 0.5) * depth);
        instance(
          ballG,
          plain,
          choose(['#658c35', '#658735', '#60883a', '#557931']),
          x,
          y + h * 0.68,
          z,
          (width / n) * 0.82,
          h * (0.38 + rand() * 0.12),
          (depth / m) * 0.82,
          AX.angle,
        );
      }
  }
  // Curved lintels are continuous solids. An open central span and exposed ribs
  // leave the underside and the large central oculus visible from ground level.
  const bend = (v) => g + 0.62 + (v * v) / 206;
  const materials = new Map();
  function solid(shape, u, y, v, h, color) {
    let geo = new T.ExtrudeGeometry(shape, { depth: h, bevelEnabled: false, curveSegments: 48 });
    geo.rotateX(-PI / 2);
    if (!materials.has(color)) materials.set(color, lambert(color));
    return pick(position(mesh(geo, materials.get(color)), u, y, v), 'gate');
  }
  function arc(v0, v1, offset, width, bottom, height, color) {
    const shape = new T.Shape(),
      n = Math.ceil((v1 - v0) / 1.25);
    for (let i = 0; i <= n; i++) {
      const v = v0 + ((v1 - v0) * i) / n;
      shape[i ? 'lineTo' : 'moveTo'](bend(v) + offset - width / 2, -v);
    }
    for (let i = n; i >= 0; i--) {
      const v = v0 + ((v1 - v0) * i) / n;
      shape.lineTo(bend(v) + offset + width / 2, -v);
    }
    shape.closePath();
    solid(shape, 0, base + bottom, 0, height, color);
  }
  for (const side of [-1, 1]) {
    arc(-45, 45, side * 4.88, 1.26, 10.46, 1.66, ivory);
    arc(-45.22, 45.22, side * 4.88, 1.69, 12.12, 0.25, trim);
    arc(-45.16, 45.16, side * 4.88, 1.57, 10.32, 0.23, trim);
    arc(-45, 45, side * 5.52, 0.055, 11.94, 0.092, '#a1927a');
    arc(side < 0 ? -45 : 23, side < 0 ? -23 : 45, 0, 8.56, 10.52, 0.58, '#eee8db');
    for (let j of [10, 13, 16, 19, 22, 26, 30, 34, 38, 42, 44.6]) {
      const v = side * j;
      F(ivory, bend(v), base + 11.14, v, 9.7, 1.25, j === 44.6 ? 0.8 : 0.38);
    }
    // Expansion joints on the front fascia.
    for (let v = -43; v <= 44; v += 4)
      F('#c8c5b9', bend(v) + side * 5.513, base + 11.2, v, 0.03, 1.42, 0.026);
  }
  for (const [x, z] of AX.columns) {
    const [, v] = axisCoords(x, z),
      center = Math.abs(v) < 12,
      height = center ? 14.55 : 10.83;
    cylinder('#e7cfb3', x, base + (height - 0.22) / 2, z, 0.69, height + 0.22);
    cylinder('#654433', x, base + 0.12, z, 0.88, 0.31);
    cylinder(wine, x, base + 0.48, z, 0.73, 0.61);
    cylinder('#9b6655', x, base + 0.8, z, 0.764, 0.09);
    for (const h of [2.25, 4.5, 6.75, 9.15]) cylinder('#bba68b', x, base + h, z, 0.7, 0.04);
    cylinder('#beaa90', x, base + 9.98, z, 0.746, 0.13);
    cylinder(warmStone, x, base + 10.32, z, 0.804, 0.57);
    if (center) cylinder('#bfa88c', x, base + 14.15, z, 0.834, 0.43);
  }
  function crown(r1, r2, y, h, col) {
    const shape = new T.Shape(),
      hole = new T.Path();
    shape.absarc(0, 0, r2, 0, PI * 2, false);
    hole.absarc(0, 0, r1, 0, PI * 2, true);
    shape.holes.push(hole);
    solid(shape, g + 1, base + y, 0, h, col);
  }
  crown(9.03, 11.15, 14.12, 1.45, ivory);
  crown(12.99, 13.54, 14.1, 1.5, ivory);
  crown(12.8, 13.76, 15.57, 0.22, trim);
  crown(12.82, 13.68, 14.02, 0.23, trim);
  crown(8.91, 11.26, 15.57, 0.16, '#b5bfc0');
  crown(12.96, 13.58, 14.36, 0.1, '#988672');
  for (let i = 0; i < 44; i++) {
    const a = (i * PI) / 22,
      [x, z] = f(g + 1 + Math.cos(a) * 12, Math.sin(a) * 12);
    box('#e7e3d9', x, base + 14.56, z, 2.25, 0.76, 0.26, AX.angle + a);
  }
  for (const side of [-1, 1]) {
    const v = side * 17.1;
    F('#f1e6d9', g + 0.25, base + 1.7, v, 6.3, 3.56, 12.7);
    F('#536d73', g + 0.25, base + 2.19, v, 6.42, 1.62, 11.45, glass);
    F('#848c88', g + 0.25, base + 3.59, v, 6.65, 0.22, 13.1);
    F(ivory, g + 0.25, base + 3.84, v, 6.93, 0.38, 13.35);
    F('#616667', g + 0.25, base + 4.07, v, 6.8, 0.12, 13.19);
    for (let j = -4; j <= 4; j++) F('#ece9db', g + 0.25, base + 2.16, v + j * 1.27, 6.5, 1.76, 0.075);
    F('#e4dfd2', g + 2, base + 1.12, side * 25.1, 1.15, 2.3, 4.2);
    F('#c5b7a5', g + 2, base + 2.31, side * 25.1, 1.4, 0.15, 4.36);
    for (const u of [g - 3.1, g + 4.35]) {
      F('#efdfd5', u, base + 3.99, side * 5.84, 0.84, 8.22, 0.83);
      F('#bda096', u, base + 0.31, side * 5.84, 0.95, 0.73, 0.95);
    }
    for (const [u, h] of [
      [g - 3.1, 7.83],
      [g + 4.35, 8.15],
    ]) {
      if (side > 0) F('#f3e2d8', u, base + h, 0, 0.84, 0.86, 12.5);
    }
    F('#e1d6c4', g + 5.5, base + 0.14, side * 18.35, 3.6, 0.39, 14.5);
    hedge(g + 5.5, side * 18.35, 3.28, 14.2, 0.82, base + 0.31);
    for (let j = 0; j < 4; j++)
      globe(g + 5.6, base + 1.14, side * (12.84 + j * 3.5), 1.26, 1.13, '#4b7134');
    for (const u of [85, 94, 103, 112, 121]) {
      F('#cac3b0', u, base + 0.12, side * 8, 5.9, 0.3, 3.25);
      hedge(u, side * 8, 5.5, 2.85, 0.76, base + 0.25);
    }
    for (let j = 0; j < 6; j++) {
      const v = side * (23 + j * 3.8),
        u = 147.8 + (j > 1 ? 1 : 0);
      if (j === 2 || j === 3 || j === 4) continue;
      globe(u, base + 0.4, v, 0.48, 0.48, '#d6d2c9');
    }
  }
  for (const basin of AX.basins) {
    for (let j = 0; j < basin.length; j++) {
      const a = basin[j],
        b = basin[(j + 1) % basin.length];
      edgeBox(a, b, base + 0.16, 0.58, 0.49, '#c3beb3');
      edgeBox(a, b, base + 0.42, 0.71, 0.1, '#e4decc');
    }
  }
  // Slender, arched water features on the two dry stone banks.
  for (const side of [-1, 1]) {
    const points = [];
    for (let j = 0; j <= 32; j++) {
      const a = (PI * j) / 32,
        [x, z] = f(102 + 17 * Math.cos(a), side * 16.7);
      points.push(new V(x, base + 0.41 + 4.1 * Math.sin(a), z));
    }
    mesh(new T.TubeGeometry(new T.CatmullRomCurve3(points), 36, 0.22, 7, false), lambert('#ece6db'));
  }
  // A continuous stone texture is mapped across the facets, with the lettering
  // drawn onto the front material so that it cannot float off at oblique angles.
  function granite(isSign) {
    const cv = document.createElement('canvas');
    const w = (cv.width = isSign ? 2048 : 1536),
      h = (cv.height = isSign ? 224 : 720);
    const c = cv.getContext('2d');
    c.fillStyle = isSign ? '#8d4335' : '#d3ae76';
    c.fillRect(0, 0, w, h);
    for (const size of [10, 23, 52, 112, 255, 610]) {
      const tile = document.createElement('canvas');
      tile.width = size;
      tile.height = Math.max(3, Math.round((size * h) / w));
      const t = tile.getContext('2d'),
        noise = t.createImageData(tile.width, tile.height);
      for (let i = 0; i < noise.data.length; i += 4) {
        let n = Math.round(rand() * 255);
        noise.data.set([n, n, n, 255], i);
      }
      t.putImageData(noise, 0, 0);
      c.globalCompositeOperation = 'overlay';
      c.globalAlpha = isSign ? 0.115 : 0.19;
      c.drawImage(tile, 0, 0, w, h);
    }
    c.globalAlpha = 1;
    c.globalCompositeOperation = 'source-over';
    for (let j = 0; j < 13500; j++) {
      c.fillStyle = rand() > 0.45 ? '#fff1ce2d' : '#46261023';
      c.fillRect(rand() * w, rand() * h, rand() * 2.8, rand() * 2.4);
    }
    if (isSign) {
      for (let i = 1; i < 12; i++) {
        c.fillStyle = '#501f1744';
        c.fillRect((w * i) / 12, 0, 1.3, h);
      }
    } else {
      // Iron stains and pale quartz veins.
      for (let j = 0; j < 36; j++) {
        c.strokeStyle = j % 3 ? '#55381622' : '#fbebc444';
        c.lineWidth = rand() * 3 + 0.5;
        c.beginPath();
        let x = rand() * w,
          y = rand() * h,
          dir = (rand() - 0.5) * 1.1;
        c.moveTo(x, y);
        for (let k = 0; k < 18; k++) {
          x += rand() * 11;
          y += dir * 10 + rand() * 6 - 3;
          c.lineTo(x, y);
        }
        c.stroke();
      }
    }
    return { cv, c };
  }
  function inscription(ctx, text, size, spacing, center, baseline, gold) {
    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.lineJoin = 'round';
    ctx.font = `${size}px STXingkai, '华文行楷', KaiTi, STKaiti, '楷体', serif`;
    ctx.fillStyle = gold ? '#ffe09c' : '#9e1f13';
    ctx.strokeStyle = gold ? '#dba552' : '#982516';
    ctx.lineWidth = gold ? 1.9 : 3;
    ctx.shadowColor = gold ? '#481715' : '#ffe9b3';
    ctx.shadowBlur = 3;
    ctx.shadowOffsetX = 2;
    ctx.shadowOffsetY = 4;
    [...text].forEach((ch, i) => {
      const x = center + (i - (text.length - 1) * 0.5) * spacing;
      ctx.strokeText(ch, x, baseline);
      ctx.fillText(ch, x, baseline);
    });
    ctx.restore();
  }
  {
    F('#b5aea2', sign, base + 0.075, 0, 4.9, 0.22, 24.4);
    F('#dbd2c4', sign, base + 0.249, 0, 4.12, 0.14, 23.96);
    F('#44332c', sign, base + 0.4, 0, 2.49, 0.2, 23.42);
    F('#743528', sign, base + 1.58, 0, 1.73, 2.2, 23);
    F('#a75c48', sign, base + 2.68, 0, 1.76, 0.072, 23.02);
    const { cv, c } = granite(true);
    inscription(c, '湖南理工大学', 154, 302, 1024, 117, true);
    const face = pick(
      mesh(new T.PlaneGeometry(23, 2.18), lambert(0xffffff, { map: canvasTex(cv) })),
      'gate',
    );
    position(face, sign + 0.876, base + 1.578, 0);
    face.rotation.y += PI / 2;
    for (let side of [-1, 1]) {
      let [x, z] = f(sign + 2.5, side * 17.5);
      cylinder('#766446', x, base + 1.43, z, 0.25, 3);
      for (let i = 0; i < 3; i++)
        globe(sign + 2.5, base + 1.05 + i * 0.85, side * 17.5, 1.75 - 0.27 * i, 0.59, '#497336');
    }
  }
  const plazaY = ground(AX.x, AX.z);
  // Round kerbstone, radial planting groups, ochre boulder and a stepped plinth.
  {
    let ring = new T.Shape(),
      hole = new T.Path();
    ring.absarc(0, 0, AX.radius + 0.15, 0, 2 * PI, false);
    hole.absarc(0, 0, AX.radius - 0.21, 0, 2 * PI, true);
    ring.holes.push(hole);
    let geometry = new T.ExtrudeGeometry(ring, { depth: 0.23, bevelEnabled: false, curveSegments: 48 });
    geometry.rotateX(-PI / 2);
    position(mesh(geometry, lambert('#d8d1bf')), 0, plazaY - 0.09, 0);
    for (let j = 0; j < 40; j++) {
      const a = (j * PI) / 20,
        u = 13.31 * Math.cos(a),
        v = 13.31 * Math.sin(a);
      if (Math.abs(u) < 2.4 || Math.abs(v) < 2.4) continue;
      globe(u, plazaY + 0.69, v, 1.1, 0.99, j % 3 === 0 ? '#7a3e41' : j % 2 ? '#59833d' : '#4e733d');
      for (let k = 0; k < 3; k++)
        globe(
          u * 0.84 + rand() * 0.55,
          plazaY + 0.33,
          v * 0.84 + rand() * 0.55,
          0.8,
          0.63,
          choose(['#798f34', '#777b35', '#486b36']),
        );
    }
    for (const d of [-1, 1])
      for (const e of [-1, 1]) {
        for (let j = 0; j < 6; j++)
          globe(
            d * (3.6 + rand() * 2.7),
            plazaY + 0.52,
            e * (6.5 + rand() * 1.5),
            1.17,
            0.94,
            choose(['#813e45', '#527932', '#427643', '#587637']),
          );
      }
    for (let j = 0; j < 3; j++)
      F(
        ['#a6a394', '#cdc8b9', '#eee3c9'][j],
        0,
        plazaY + 0.065 + j * 0.143,
        0,
        7.5 - j * 0.78,
        0.157,
        12.05 - j * 0.51,
      );
    F('#827764', 0, plazaY + 0.49, 0, 4.34, 0.13, 10.58);
    const outline = [
      [-4.2, 0.03],
      [-4.82, 0.5],
      [-4.67, 1.5],
      [-4.85, 1.94],
      [-4.43, 2.5],
      [-4.28, 3.18],
      [-3.67, 3.46],
      [-2.34, 3.64],
      [-1.67, 3.96],
      [-0.6, 4.07],
      [0.6, 3.78],
      [1.01, 3.83],
      [2.28, 3.49],
      [3.53, 3.41],
      [4.22, 3.02],
      [4.31, 2.52],
      [4.81, 2.13],
      [4.57, 1.73],
      [4.83, 0.82],
      [4.24, 0.03],
      [2.47, -0.1],
      [0.15, -0.07],
      [-2.37, -0.17],
    ];
    const rings = [],
      pos = [],
      uv = [],
      tint = [],
      n = outline.length;
    for (const [u, scale, jitter] of [
      [1.35, 0.91, 0],
      [0.92, 1, 0.15],
      [-0.08, 1.035, 0.24],
      [-1.21, 0.94, 0.29],
      [-1.64, 0.76, 0.14],
    ]) {
      rings.push(
        outline.map(([w, y]) => [
          u + (rand() - 0.5) * jitter,
          (y - 1.65) * scale + 1.65 + (rand() - 0.5) * jitter,
          w * scale + (rand() - 0.5) * jitter,
        ]),
      );
    }
    function triangle(a, b, c, shade) {
      for (const [u, y, sx] of [a, b, c]) {
        const [x, z] = f(u, -sx);
        pos.push(x, plazaY + 0.58 + y, z);
        uv.push((sx + 5.6) / 11.2, (y + 0.55) / 5.4);
        tint.push(shade, shade, shade);
      }
    }
    for (let j = 0; j < n; j++) {
      const next = (j + 1) % n;
      triangle([1.35, 1.86, 0], rings[0][next], rings[0][j], 1);
      triangle([-1.64, 1.85, 0], rings[4][j], rings[4][next], 0.82);
      for (let i = 1; i < rings.length; i++) {
        const a = rings[i - 1],
          b = rings[i];
        triangle(a[j], a[next], b[next], 0.72 + rand() * 0.27);
        triangle(b[next], b[j], a[j], 0.74 + rand() * 0.25);
      }
    }
    let body = createGeometry(pos, uv);
    body.setAttribute('color', new T.Float32BufferAttribute(tint, 3));
    const { cv, c } = granite(false),
      back = canvasTex(cv.cloneNode());
    back.image.getContext('2d').drawImage(cv, 0, 0);
    inscription(c, '至善穷理', 212, 245, 768, 404, false);
    const rockMat = (map) =>
      lambert(0xffffff, { side: T.DoubleSide, map, vertexColors: true, flatShading: true });
    // Keep the reverse face and edges free of mirrored lettering.
    let front = [],
      rest = [];
    for (let i = 0; i < pos.length / 3; i += 3) (i % 30 === 0 ? front : rest).push(i, i + 1, i + 2);
    body.setIndex(front.concat(rest));
    body.addGroup(0, front.length, 0);
    body.addGroup(front.length, rest.length, 1);
    pick(mesh(body, [rockMat(canvasTex(cv)), rockMat(back)]), 'plaza');
  }
  // Six square planters sit between the split pedestrian paths.
  for (const u of AX.planters) {
    const y = ground(...f(u, 0));
    F('#a7a08c', u, y + 0.24, 0, 4.9, 0.98, 4.9);
    F('#d2c3a7', u, y + 0.76, 0, 5, 0.16, 5);
    hedge(u, 0, 4.5, 4.5, 0.63, y + 0.8);
    globe(u, y + 2.15, 0, 1.59, 1.31, '#3d673d');
    globe(u, y + 2.95, 0, 1.18, 1.04, '#427140');
  }
  // Three flights. The cap of each tread and the eye-height calculation use the
  // same discrete elevation, including both landings and the two end aprons.
  const cuts = [
    -126,
    ...stairs.starts.flatMap((start) =>
      Array.from({ length: stairs.count }, (_, i) => start + i * stairs.tread),
    ),
    -93,
  ];
  for (let i = 1; i < cuts.length; i++) {
    const a = cuts[i - 1],
      b = cuts[i],
      u = (a + b) * 0.5,
      y = stairSurface(u),
      depth = b - a;
    const bottom = stairs.top - stairs.starts.length * stairs.count * stairs.rise - 0.55;
    F('#918d83', u, (y + bottom) / 2 - 0.03, 0, depth + 0.003, y - bottom - 0.06, stairs.width);
    F('#dfdcd2', u, y - 0.036, 0, depth + 0.012, 0.072, stairs.width);
    if (i < cuts.length - 1) F('#ada99f', b - 0.047, y - 0.013, 0, 0.11, 0.04, stairs.width);
    for (const v of [-7.55, 0, 7.55]) F('#b89685', u, y - 0.009, v, depth, 0.028, 0.32);
    for (const side of [-1, 1]) {
      F(
        '#b8b19e',
        u,
        (y + bottom) / 2 + 0.18,
        side * (stairs.width / 2 + 0.32),
        depth + 0.004,
        y - bottom + 0.44,
        0.64,
      );
      F('#e7e2d6', u, y + 0.43, side * (stairs.width / 2 + 0.32), depth + 0.01, 0.15, 0.79);
    }
  }
  // The last six risers sit directly on the upper edge of the transverse drive.
  const westCuts=[-154,...Array.from({length:6},(_,i)=>-149+.58*i),-137];
  for(let i=1;i<westCuts.length;i++){
    const a=westCuts[i-1],b=westCuts[i],u=(a+b)*.5,y=upperLanding(u);
    F('#aba497',u,(y+14.32)/2,0,b-a,y-14.34,47.8);
    F('#e5dfd2',u,y-.038,0,b-a+.002,.076,47.8);
    if(i<7) F('#91887f',b-.06,y+.004,0,.12,.016,47.8);
    for(const v of [-20,-10,0,10,20]) F('#ab7964',u,y+.002,v,b-a,.012,.17);
  }
  const [fu,fv]=AX.flag,[fx,fz]=f(fu,fv),level=ground(fx,fz);
  for(let i=0;i<4;i++){
    F(i===3?'#a85642':'#a89c91',fu,level+.08+.16*i,0,5.8-.64*i,.16,7.6-.64*i);
    F('#efeadc',fu,level+.16+.16*i,0,5.81-.64*i,.035,7.61-.64*i);
  }
  cylinder('#9e4533',fx,level+.98,fz,.65,.7);
  cylinder('#dcbe86',fx,level+1.33,fz,.71,.08);
  cylinder('#c1cacc',fx,level+10.16,fz,.089,18);
  instance(ballG,plain,'#d8a54e',fx,level+19.2,fz,.16,.16,.16);
  const flag=document.createElement('canvas');flag.width=900;flag.height=600;
  const pen=flag.getContext('2d');pen.fillStyle='#e02022';pen.fillRect(0,0,900,600);
  pen.fillStyle='#ffdb54';
  for (const [x,y,r] of [[5,5,3],[10,2,1],[12,4,1],[12,7,1],[10,9,1]]){
    pen.beginPath();
    for(let j=0;j<10;j++){
      const a=(r===3?-PI/2:Math.atan2(5-y,5-x))+j*PI/5,rr=r*(j%2?.382:1);
      pen.lineTo(30*(x+rr*Math.cos(a)),30*(y+rr*Math.sin(a)));
    }
    pen.closePath();pen.fill();
  }
  const cloth=lambert('#ffffff',{map:canvasTex(flag),side:T.DoubleSide});
  cloth.onBeforeCompile=s=>{
    s.uniforms.tFlag=air.clock;s.uniforms.wFlag=air.wind;
    s.vertexShader='uniform float tFlag,wFlag;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
      float flutter=uv.x*(.19+.1*wFlag);
      transformed.z+=flutter*(sin(11.*uv.x-tFlag*(3.+wFlag))+.37*sin(19.*uv.x+uv.y*1.3-tFlag*5.));
      transformed.y+=.1*sin(uv.x*9.-tFlag*3.)*uv.x-.32*uv.x*uv.x;`);
  };
  const clothMesh=mesh(new T.PlaneGeometry(3.6,2.4,32,9).translate(1.86,0,0),cloth);
  clothMesh.position.set(fx,level+17.85,fz);clothMesh.rotation.y=PI*.38-AX.angle;
}
// Draw the paving directly in survey metres at eight pixels per metre. It is
// sampled by the terrain shader, so its top follows every original triangle.
function entrancePaving() {
  const cv = document.createElement('canvas');
  cv.width = 3680;
  cv.height = 1024;
  const c = cv.getContext('2d');
  c.scale(8, 8);
  c.translate(266, 64);
  const ash = '#c9c7c0',
    red = '#ad7668',
    edge = '#8c5d50',
    tile = '#ceccc5';
  function path(p) {
    c.beginPath();
    p.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
  }
  function fill(color) {
    c.fillStyle = color;
    c.fill();
  }
  function paint(color, width) {
    c.strokeStyle = color;
    c.lineWidth = width;
    c.stroke();
  }
  function disk(u, v, r, color) {
    c.beginPath();
    c.arc(u, v, r, 0, 2 * PI);
    fill(color);
  }
  function line(a, b, color, width) {
    path([a, b]);
    paint(color, width);
  }
  function rect(x, z, w, h, color) {
    c.fillStyle = color;
    c.fillRect(x, z, w, h);
  }
  function pattern(points, start, end, du, dv) {
    c.save();
    path(points);
    c.closePath();
    fill(tile);
    c.clip();
    for (let u = start; u < end; u += du) {
      for (let v = -6 * dv; v < 6 * dv; v += dv) {
        rect(u, v, du, dv, Math.round((u - start) / du + v / dv) % 2 ? '#d1cfc9' : '#c9c9c6');
        rect(u + 0.85, v + 0.85, du - 1.7, dv - 1.7, '#d7d4cd');
        rect(u + 0.99, v + 0.99, du - 1.98, dv - 1.98, ash);
        rect(u + 1.12, v + 1.12, du - 2.24, dv - 2.24, '#d8d6d1');
      }
    }
    for (let u = start; u <= end; u += du) rect(u - 0.47, -60, 0.94, 115, red);
    for (let v = -6 * dv; v < 6 * dv; v += dv) rect(start, v - 0.47, end - start, 0.94, red);
    for (let u = start; u <= end; u += du)
      for (let v = -6 * dv; v < 6 * dv; v += dv) {
        rect(u - 0.87, v - 0.87, 1.74, 1.74, '#7c8080');
        rect(u - 0.69, v - 0.69, 1.38, 1.38, '#929392');
        rect(u - 0.25, v - 0.25, 0.5, 0.5, '#b1aea6');
      }
    path(points);
    c.closePath();
    paint(edge, 1.8);
    paint(red, 1.38);
    c.restore();
  }
  pattern(AX.forecourt, -265, -128, 10, 10);
  pattern(
    [
      [-125, -15],
      [126, -15],
      [126, 15],
      [-125, 15],
    ],
    -128,
    128,
    8,
    7.5,
  );
  for (const v of [-1, 1])
    for (const u of [-96, -70, -43, 41, 66]) rect(u - 1.25, v * 16.5 - 1.25, 2.5, 2.5, ash);
  for (let v = -8.8; v <= 8.8; v += 1.43) rect(-135.6, v, 9.2, 0.64, '#f8f6e9');
  pattern(AX.mouth, -15, 15, 5, 9);
  for (const [k, x, z] of [[-6, 646, 496]]) {
    const a = (k * PI) / 12,
      u = 19 * Math.cos(a),
      v = -19 * Math.sin(a),
      [px, pz] = axisCoords(x, z),
      l = Math.hypot(px - u, pz - v) - 5.2;
    c.save();
    c.translate(u, v);
    c.rotate(Math.atan2(pz - v, px - u));
    rect(0, -5.5, l, 11, red);
    rect(0, -4.68, l, 9.36, tile);
    rect(0, -0.26, l, 0.52, red);
    for (let i = 6; i < l; i += 7) rect(i - 0.4, -5, 0.8, 10, red);
    c.restore();
  }
  for (const [r, color] of [
    [25.4, edge],
    [25.17, red],
    [24.16, '#d5d1c7'],
    [21.46, '#b18171'],
    [20.95, '#c7c7c4'],
  ])
    disk(0, 0, r, color);
  for (let j = 0; j < 24; j++) {
    const a = (j * PI) / 12;
    line([15 * Math.cos(a), 15 * Math.sin(a)], [25 * Math.cos(a), 25 * Math.sin(a)], red, 0.72);
  }
  disk(0, 0, 15.95, red);
  disk(0, 0, AX.radius, '#80a752');
  for (const side of [false, true]) {
    c.save();
    if (side) c.rotate(PI / 2);
    rect(-14.9, -1.73, 29.8, 3.46, '#ab8b71');
    rect(-14.9, -1.4, 29.8, 2.8, '#d6d1c4');
    c.restore();
  }
  rect(125, -27.4, 24, 54.8, '#c2beb4');
  rect(143, -16.4, 19.7, 32.8, '#d4cfc4');
  for (let i = 0; i < 7; i++) rect(125 + i * 4, -27, 0.16, 54, '#9c9488');
  for (const side of [-1, 1])
    for (const v of [8, 16, 24]) rect(125, v * side - 0.13, 24, 0.26, '#91877f');
  rect(149, -12.9, 12.7, 25.8, '#b7b1a8');
  rect(161.7, -4.18, 20.4, 8.36, '#a89e90');
  rect(161.7, -3.83, 20.4, 7.66, '#bdbcb5');
  // Soft contact shadows shape the planting beds, column shoes and solid wing roofs.
  function shade(u, v, w, d, amount = 0.31) {
    c.save();
    c.translate(u, v);
    c.scale(w, d);
    const gradient = c.createRadialGradient(0, 0, 0.05, 0, 0, 1);
    gradient.addColorStop(0, `rgba(35,31,21,${amount})`);
    gradient.addColorStop(0.55, `rgba(35,31,21,${amount * 0.58})`);
    gradient.addColorStop(1, 'rgba(36,32,22,0)');
    disk(0, 0, 1, gradient);
    c.restore();
  }
  for (let i = 0; i < 40; i++) {
    const a = (i * PI) / 20,
      u = 13.31 * Math.cos(a),
      v = 13.31 * Math.sin(a);
    if (Math.abs(u) > 2.4 && Math.abs(v) > 2.4) shade(u - 0.45, v + 0.25, 2.1, 1.94, 0.49);
  }
  shade(-0.8, 0.45, 6.6, 8.9, 0.6);
  shade(0, 0.1, 5.5, 9, 0.42);
  for (const u of AX.planters) shade(u - 1, 0.6, 5.8, 4.8, 0.58);
  for (const side of [-1, 1]) {
    for (const u of [85, 94, 103, 112, 121]) shade(u - 0.6, side * 8 + 0.47, 5.36, 2.74, 0.46);
    for (let i = 0; i < 4; i++) shade(134, side * (12.84 + i * 3.5), 6.6, 3.3, 0.39);

    for (const t of [126.74, 136.5]) {
      const pts = Array.from({ length: 46 }, (_, j) => [t + (j * j) / 206 - 5.1, j * side + 3.24]);
      path(pts);
      paint('#362d2722', 2.4);
      paint('#352f291e', 1.6);
      path(pts.slice(23));
      paint('#302c2919', 9.2);
    }
  }
  for (const [x, z] of AX.columns) {
    let [u, v] = axisCoords(x, z);
    shade(u - 0.34, v + 0.22, 2.4, 2.2, 0.5);
    line([u, v], [u - 5.1, v + 3.24], '#342c2725', 1.4);
  }
  for (let v = -10; v <= 10; v += 2) shade(156.35, v, 3.65, 4.43, 0.31);
  for (const [x, z, r] of D.plants) {
    const [u, v] = axisCoords(x, z);
    if (u < -265 || u > 183 || Math.abs(v) > 60) continue;
    c.save();
    c.globalCompositeOperation = 'source-atop';
    shade(u - r * 0.78, v + r * 0.48, 1.6 * r, 1.47 * r, 0.29);
    c.restore();
  }
  const map = canvasTex(cv);
  map.wrapS = map.wrapT = T.ClampToEdgeWrapping;
  map.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  return map;
}
