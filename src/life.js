// Local, illustrative traffic. Metres travelled determine pose, including when
// the render rate changes. There is no external tracking or live data feed.
function campusLife() {
  const people = [],
    paths = [],
    groups = [],
    o = new T.Object3D(),
    root = new T.Object3D(),
    joint = new V(),
    white = '#eee9df',
    dark = '#22303a',
    skin = ['#d79676', '#efbe9a', '#cd9473'],
    shirts = ['#edac4b', '#f1ede6', '#227c90', '#5b8ca9', '#cf5748', '#b89abc', '#243d5e'],
    paints = ['#eeeeeb', '#406490', '#c14338', '#384454', '#afbec6', '#f7f8f3', '#68a597'];
  function batch(geo, n, material = lambert('#ffffff')) {
    const m = new T.InstancedMesh(geo, material, n);
    m.frustumCulled = false;
    m.instanceMatrix.setUsage(T.DynamicDrawUsage);
    scene.add(m);
    groups.push(m);
    return m;
  }
  const blocks = batch(boxG, 7400),
    spheres = batch(new T.SphereGeometry(1, 8, 5), 1700),
    wheels = batch(new T.TorusGeometry(0.326, 0.027, 5, 22), 140),
    tire = batch(new T.CylinderGeometry(0.315, 0.315, 0.22, 14).rotateX(PI / 2), 1400),
    lights = batch(boxG, 1150, new T.MeshBasicMaterial({ color: 0xffedc8 })),
    shade = batch(
      new T.CircleGeometry(1, 12).rotateX(-PI / 2),
      550,
      new T.MeshBasicMaterial({ transparent: true, depthWrite: false, opacity: 0.24, color: 0x162a35 }),
    );
  const color = new T.Color();
  function piece(g, c, x, y, z, w, h, d, tilt = 0) {
    if (g.count >= g.instanceMatrix.count) return;
    o.position.set(x, y, z);
    o.scale.set(w, h, d);
    o.rotation.set(0, 0, tilt);
    o.updateMatrix();
    o.matrix.premultiply(root.matrix);
    g.setMatrixAt(g.count, o.matrix);
    g.setColorAt(g.count++, color.set(c));
  }
  function bone(c, z, x, y, u, v, r) {
    piece(
      blocks,
      c,
      (x + u) / 2,
      (y + v) / 2,
      z,
      Math.hypot(x - u, y - v) + 0.025,
      r,
      r,
      Math.atan2(v - y, u - x),
    );
  }
  function route(points, width, type, spacing) {
    const legs = [];
    let length = 0;
    for (let i = 1; i < points.length; i++) {
      const [x, z] = points[i - 1],
        dx = points[i][0] - x,
        dz = points[i][1] - z,
        len = Math.hypot(dx, dz);
      if (len < 0.01) continue;
      legs.push({ x, z, u: dx / len, v: dz / len, start: length, end: length + len });
      length += len;
    }
    if (length < spacing * 0.66) return;
    const loop = points[0][0] === points.at(-1)[0] && points[0][1] === points.at(-1)[1];
    const path = { legs, length, width, type, loop };
    paths.push(path);
    const n = Math.max(1, Math.round(length / spacing));
    for (let i = 0; i < n; i++) {
      const car = type === 'car',
        bike = type === 'bike',
        dir = i % 2 ? 1 : -1,
        lane = car
          ? width > 20
            ? 5.8
            : width * 0.218
          : bike
            ? 0.56
            : type === 'shore'
              ? 1.54
              : width / 2 - 0.51;
      people.push({
        path,
        dir,
        lane,
        offset: ((i + 0.16 + rand() * 0.66) * length) / n,
        pace: car ? (width > 20 ? 10.6 : 5.85) : bike ? 3.36 + rand() : 1.02 + 0.52 * rand(),
        shirt: choose(car ? paints : shirts),
        hair: choose(['#2d2422', '#3d3028', '#252225']),
        skin: choose(skin),
        pants: choose([dark, '#455b75', '#58564d']),
        scale: 0.91 + rand() * 0.15,
      });
    }
  }
  route(D.site.walk, 5.2, 'shore', 29);
  route(D.site.walk, 5.2, 'bike', 64);
  for (const [, index] of D.traffic) {
    const [w, p] = D.roads[index];
    route(p, w, 'car', 106);
  }
  for (const [w, p] of D.roads) {
    const [x, z] = p[0];
    if (w < 20 && w >= 4 && p.length >= 3) route(p, w, 'walk', x < 400 && z > 50 && z < 385 ? 45 : 103);
  }
  function sample(path, d, lane) {
    const t = path.loop ? ((d % path.length) + path.length) % path.length : clamp(d, 0, path.length),
      l = path.legs.find((q) => q.end >= t) || path.legs.at(-1),
      s = t - l.start;
    return [l.x + l.u * s - l.v * lane, l.z + l.v * s + l.u * lane];
  }
  function locate(a, time) {
    const p = a.path,
      car = p.type === 'car',
      pier = p.type === 'bike' || p.type === 'shore',
      run = a.offset + a.pace * time,
      cycle = Math.floor(run / p.length),
      u = run % p.length,
      dir = a.dir * (p.loop || cycle % 2 === 0 ? 1 : -1),
      look = car ? 1.42 : 0.41;
    // Join both lanes with a semicircle at a dead end, keeping speed continuous through the turn.
    let d = dir === 1 ? u : p.length - u,
      lane = dir * a.lane,
      turn = 0;
    const endDist = Math.min(d, p.length - d);
    if (!p.loop && endDist < (a.lane * PI) / 2) {
      const left = d < p.length / 2,
        t = endDist / a.lane,
        edge = a.lane * (PI / 2 - Math.cos(t));
      d = left ? edge : p.length - edge;
      lane *= Math.sin(t);
      turn = dir * (left ? 1 : -1) * (PI / 2 - t);
    }
    const [ax, az] = sample(p, d - look, 0),
      [bx, bz] = sample(p, d + look, 0),
      angle = Math.atan2(bz - az, bx - ax),
      [cx, cz] = sample(p, d, 0),
      x = cx - Math.sin(angle) * lane,
      z = cz + Math.cos(angle) * lane,
      h = (x, z) => (pier ? lakeLevel(z) : ground(x, z, p.width > 20 ? BR.road : undefined)),
      y = h(x, z),
      grade =
        (h(bx - Math.sin(angle) * lane, bz + Math.cos(angle) * lane) -
          h(ax - Math.sin(angle) * lane, az + Math.cos(angle) * lane)) /
        Math.max(0.1, Math.hypot(ax - bx, az - bz));
    return {
      x,
      y,
      z,
      angle: angle + (dir < 0 ? PI : 0) + turn,
      slope: dir * Math.atan(grade) * Math.cos(turn),
      run,
      pier,
    };
  }
  function car(a, r, near) {
    piece(blocks, a.shirt, 0, 0.65, 0, 4.23, 0.69, 1.78);
    piece(blocks, '#2e485b', -0.12, 1.19, 0, 2.51, 0.51, 1.61);
    piece(blocks, a.shirt, -0.14, 1.48, 0, 2.42, 0.115, 1.66);
    for (const s of [-1, 1]) {
      piece(lights, 0xfff6d6, 2.127, 0.75, s * 0.61, 0.06, 0.18, 0.43);
      piece(lights, 0xf23521, -2.127, 0.79, s * 0.61, 0.06, 0.18, 0.41);
      if (!near) continue;
      piece(blocks, a.shirt, -0.14, 1.24, s * 0.82, 0.089, 0.52, 0.054);
      piece(blocks, a.shirt, 0.94, 1.04, s * 0.96, 0.23, 0.15, 0.22);
      piece(blocks, '#334955', s * 1.327, 1.18, 0, 0.1, 0.64, 1.59, -s * 0.51);
      piece(blocks, '#244463', s * 2.129, 0.51, 0, 0.034, 0.148, 0.43);
      for (const k of [-1, 1]) {
        piece(tire, 0x202329, 1.36 * k, 0.32, 0.845 * s, 1, 1, 1);
        piece(tire, 0xafb8b8, 1.36 * k, 0.32, 0.917 * s, 0.58, 0.58, 0.45);
        piece(blocks, dark, 1.36 * k, 0.32, 0.971 * s, 0.29, 0.044, 0.011, -r / 0.315);
      }
    }
    piece(shade, 0xffffff, 0, 0.024, 0, 2.47, 1, 1.08);
  }
  function human(a, r, bike, near) {
    const phase = r * (bike ? 2.4 : 4.66),
      step = Math.sin(phase),
      hip = bike ? 0.98 : 0.87 + 0.032 * Math.abs(step),
      lean = bike ? 0.14 : 0,
      head = hip + 0.69,
      bag = '#414864';
    piece(spheres, a.shirt, lean, hip + 0.285, 0, 0.189, 0.355, 0.248, bike ? -0.39 : 0);
    piece(spheres, a.skin, lean * 2, head, 0, 0.138, 0.165, 0.131);
    piece(spheres, a.hair, lean * 2 - 0.014, head + 0.066, 0, 0.147, 0.124, 0.138);
    if (near) piece(blocks, bag, lean - 0.189, hip + 0.285, 0, 0.145, 0.357, 0.31, bike ? -0.38 : 0);
    for (const s of [-1, 1]) {
      const foot = bike ? 0.09 + s * 0.174 * Math.cos(phase) : s * 0.345 * step,
        ankle = bike ? 0.35 + s * 0.174 * step : 0.09 + Math.max(0, Math.cos(phase) * s) * 0.128,
        knee = bike ? 0.314 + foot * 0.43 : 0.047 + foot * 0.52 + Math.max(0, s * Math.cos(phase)) * 0.11;
      const mid = (hip + ankle) * 0.5 + 0.022;
      bone(a.pants, s * 0.094, 0, hip, knee, mid, 0.139);
      bone(a.pants, s * 0.094, knee, mid, foot, ankle, 0.11);
      piece(blocks, white, foot + 0.046, ankle - 0.028, s * 0.094, 0.21, 0.095, 0.113);
      const elbow = bike ? 0.32 : -s * step * 0.19;
      bone(a.shirt, s * 0.208, lean, hip + 0.47, elbow, hip + 0.2, 0.108);
      bone(
        a.skin,
        s * 0.208,
        elbow,
        hip + 0.2,
        bike ? 0.52 : elbow + 0.08,
        bike ? 1.16 : hip - 0.027,
        0.079,
      );
      if (!bike) continue;
      piece(wheels, dark, s * 0.579, 0.35, 0, 1, 1, 1);
      if (near)
        for (let j = 0; j < 4; j++)
          piece(blocks, '#b9c5c6', s * 0.579, 0.35, 0, 0.626, 0.012, 0.014, (j * PI) / 4 - r / 0.326);
      bone('#e3a735', 0, s * 0.579, 0.35, 0.078, 0.4, 0.056);
      bone('#e3a735', 0, s * 0.579, 0.35, s < 0 ? -0.08 : 0.51, s < 0 ? 0.83 : 1.21, 0.05);
    }
    if (bike) {
      bone(dark, 0, -0.08, 0.83, 0.078, 0.4, 0.06);
      bone('#e3a735', 0, -0.08, 0.83, 0.51, 0.91, 0.067);
      piece(blocks, dark, 0.51, 1.18, 0, 0.05, 0.05, 0.48);
    }
    piece(shade, 0xffffff, 0, 0.035, 0, bike ? 1.01 : 0.41, 1, 0.29);
  }
  function update(time) {
    for (const g of groups) g.count = 0;
    // These vehicles remain parked. No driving route enters either car park.
    for(const [i,[x,z,a,side]] of D.parking.entries()){
      if(i%9===2 || i%7===5 || (camera.position.x-x)**2+(camera.position.z-z)**2>500**2) continue;
      const dir=a+side*PI/2,dx=Math.cos(dir),dz=Math.sin(dir);
      const slope=Math.atan((ground(x+dx*2,z+dz*2)-ground(x-dx*2,z-dz*2))/4);
      root.position.set(x,ground(x,z)+.055,z);
      root.rotation.set(0,-dir,slope,'YXZ');root.scale.setScalar(.96);root.updateMatrix();
      car({shirt:paints[(i*7+Math.floor(i*.618))%paints.length]},0,true);
    }
    for (const a of people) {
      const carMode = a.path.type === 'car',
        bike = a.path.type === 'bike',
        p = locate(a, time),
        { x, y, z, angle, slope, run } = p;
      if(campusCast.shot && ((x>600&&z>350&&z<520) || (x>318&&x<385&&z<-248&&z>-298)))continue;
      const dist = camera.position.distanceToSquared(joint.set(x, y, z));
      if (dist > (carMode ? 745 : 410) ** 2 || y < 0.62 || (!p.pier && !canWalk(x, z, y))) continue;
      root.position.set(x, y + 0.046, z);
      root.rotation.set(0, -angle, carMode || bike ? slope : 0, 'YXZ');
      root.scale.setScalar(carMode ? 1 : a.scale);
      root.updateMatrix();
      if (carMode) car(a, run, dist < 310 ** 2);
      else human(a, run, bike, dist < 128 ** 2);
    }
    for (const g of groups) {
      g.visible = !!g.count;
      if (g.count) {
        g.instanceColor.needsUpdate = true;
        g.instanceMatrix.needsUpdate = true;
      }
    }
  }
  return { people, paths, locate, update, groups };
}
