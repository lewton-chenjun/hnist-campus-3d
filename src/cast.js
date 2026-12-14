// Animated, articulated figures. Local +Z is forward. All poses follow the scene clock.
function buildCampusCast() {
  const root = new T.Object3D(),
    item = new T.Object3D(),
    color = new T.Color();
  const up = new V(0, 1, 0),
    groups = [];
  function batch(geometry, n, material = lambert(0xffffff)) {
    const group = new T.InstancedMesh(geometry, material, n);
    group.count = 0;
    group.frustumCulled = false;
    group.instanceMatrix.setUsage(T.DynamicDrawUsage);
    scene.add(group);
    groups.push(group);
    return group;
  }
  const ball = batch(new T.SphereGeometry(1, 12, 9), 1900),
    block = batch(boxG, 1100),
    tube = batch(new T.CylinderGeometry(0.9, 1, 1, 10), 1800),
    robe = batch(new T.CylinderGeometry(0.195, 0.294, 1, 18), 64),
    shade = batch(
      new T.CircleGeometry(1, 22).rotateX(-PI / 2),
      180,
      new T.MeshBasicMaterial({ transparent: true, opacity: 0.29, depthWrite: false }),
    );
  function place(x, y, z, a, s = 1) {
    root.position.set(x, y, z);
    root.rotation.set(0, a, 0);
    root.scale.setScalar(s);
    root.updateMatrix();
  }
  function push(g, c) {
    if (g.count >= g.instanceMatrix.count) throw Error('Actor batch exceeded: ' + g.id);
    item.updateMatrix();
    item.matrix.premultiply(root.matrix);
    g.setMatrixAt(g.count, item.matrix);
    g.setColorAt(g.count++, color.set(c));
  }
  function part(g, c, x, y, z, w, h, d, rz = 0, rx = 0, ry = 0) {
    item.position.set(x, y, z);
    item.rotation.set(rx, ry, rz, 'YXZ');
    item.scale.set(w, h, d);
    push(g, c);
  }
  function rod(c, a, b, r) {
    const d = new V(...b).sub(new V(...a));
    item.position.fromArray(a).addScaledVector(d, 0.5);
    item.scale.set(r, d.length() + 0.009, r);
    item.quaternion.setFromUnitVectors(up, d.normalize());
    push(tube, c);
  }
  const ink = 0x192034,
    black = 0x181923,
    milk = 0xfff7e6,
    brass = 0xf7bb4a;
  const shirts = [0xe88042, 0x22858c, 0x426da1, 0xe5bd78, 0xd86464, 0xf4e7cd, 0x7a91b3, 0x48795c];
  const bags = [0xe59a43, 0xb4ced7, 0x9e5859, 0x254658, 0x899c83, 0x395e96];
  function actor(i, role, t, action = 0) {
    const fresh = role === 'new',
      grad = role === 'grad',
      singer = role === 'voice',
      strings = role === 'guitar',
      keys = role === 'keys';
    const band = singer || strings || keys,
      seated = role === 'fan';
    const skin = [0xe9ae87, 0xf0bb96, 0xd4926e, 0xf1c5a2, 0xe5a780][i % 5];
    const hair = [0x241c24, 0x302523, 0x231b1a, 0x56352c][i % 4],
      longHair = i % 4 === 0 || i % 5 === 2;
    const shirt = grad
      ? i % 3
        ? 0x1c2942
        : 0x18243a
      : singer
        ? 0xca3847
        : strings
          ? 0xd58035
          : keys
            ? 0x39848e
            : shirts[i % 8];
    const trim = [0x28a4ab, 0xce565e, 0xd0954b][Math.floor(i / 4) % 3];
    const phase = t * 6.25 + i * 2.67,
      stride = fresh ? Math.sin(phase) : 0;
    const side = band ? 0.048 * Math.sin(t * 3.14 + i) : 0.009 * Math.cos(phase * 0.52);
    const bob = fresh
      ? 0.032 * Math.abs(stride)
      : band
        ? 0.019 * Math.cos(phase)
        : 0.007 * Math.sin(phase * 0.4);
    const hip = (seated ? 0.48 : 0.9) + bob,
      chest = hip + 0.28,
      head = hip + 0.72;
    if (!seated) part(shade, 0x172429, -0.065, 0.022, 0.01, 0.345, 1, 0.243);
    for (const s of [-1, 1]) {
      const foot = [
        s * 0.112,
        0.082 + (fresh ? 0.135 * Math.max(0, -s * Math.cos(phase)) : 0),
        seated ? 0.44 : s * 0.328 * stride,
      ];
      const knee = [
        s * 0.107,
        seated ? 0.48 : (hip + foot[1]) * 0.5 + 0.018,
        seated ? 0.42 : foot[2] * 0.49 + 0.048 + (fresh ? 0.108 * Math.max(0, -s * Math.cos(phase)) : 0),
      ];
      const trouser = i % 3 === 1 ? 0x39485b : 0x202738;
      rod(trouser, [s * 0.095, hip, 0], knee, 0.092);
      rod(trouser, knee, foot, 0.074);
      part(ball, trouser, ...knee, 0.078, 0.079, 0.078);
      part(ball, grad ? black : milk, foot[0], foot[1] - 0.014, foot[2] + 0.04, 0.081, 0.063, 0.147);
      part(
        block,
        grad ? 0x161826 : 0xddd9cf,
        foot[0],
        foot[1] - 0.052,
        foot[2] + 0.045,
        0.152,
        0.028,
        0.235,
      );
    }
    part(ball, shirt, side * 0.55, chest - 0.015, 0, 0.223, 0.346, 0.155, -side);
    part(ball, shirt, side, chest + 0.135, 0, 0.254, 0.139, 0.15, -side);
    part(tube, skin, side, hip + 0.555, 0.005, 0.073, 0.16, 0.075);
    part(ball, skin, side, head, 0, 0.137, 0.17, 0.142);
    part(ball, hair, side, head + 0.075, -0.018, 0.153, 0.126, 0.156);
    part(ball, hair, side, head + 0.008, -0.077, 0.15, 0.136, 0.102);
    if (longHair) part(ball, hair, side, head - 0.064, -0.109, 0.165, 0.219, 0.097);
    else part(ball, hair, side - 0.076, head + 0.074, 0.076, 0.072, 0.049, 0.067, -0.35);
    for (const s of [-1, 1]) {
      part(ball, skin, side + s * 0.136, head - 0.016, 0, 0.025, 0.04, 0.027);
      part(ball, black, side + s * 0.054, head + 0.002, 0.133, 0.009, 0.014, 0.007);
      part(ball, hair, side + s * 0.057, head + 0.037, 0.129, 0.025, 0.005, 0.008, s * 0.11);
      part(ball, 0xc6816a, side + s * 0.085, head - 0.045, 0.109, 0.024, 0.01, 0.009);
    }
    part(
      ball,
      0x903d3e,
      side,
      head - 0.071,
      0.128,
      0.03,
      singer ? 0.012 + 0.016 * Math.abs(Math.sin(phase)) : 0.008,
      0.007,
    );
    if (grad) {
      part(robe, shirt, 0, hip - 0.075, 0, 1, 0.84, 0.76);
      for (const s of [-1, 1]) {
        rod(trim, [side + s * 0.19, hip + 0.514, 0.067], [side * 0.7, hip + 0.267, 0.168], 0.045);
        rod(brass, [side + s * 0.178, hip + 0.53, 0.076], [side * 0.7, hip + 0.3, 0.17], 0.008);
      }
      part(tube, black, side, head + 0.135, -0.01, 0.164, 0.092, 0.167);
      part(block, ink, side, head + 0.202, -0.01, 0.36, 0.032, 0.36, 0, 0, 0.79);
      part(ball, brass, side, head + 0.224, 0, 0.023, 0.012, 0.023);
      rod(brass, [side, head + 0.225, 0], [side + 0.192, head + 0.221, 0.038], 0.008);
      rod(brass, [side + 0.192, head + 0.216, 0.038], [side + 0.203, head + 0.067, 0.055], 0.007);
      part(tube, brass, side + 0.203, head + 0.055, 0.055, 0.017, 0.069, 0.016);
      part(ball, 0xce4446, side + 0.118, hip + 0.373, 0.16, 0.033, 0.032, 0.016);
    }
    if (fresh) {
      const col = bags[i % bags.length];
      part(ball, col, side * 0.3, chest, -0.18, 0.205, 0.271, 0.133);
      part(block, col, 0, chest - 0.04, -0.18, 0.35, 0.38, 0.213);
      part(block, ink, 0, chest - 0.091, -0.298, 0.29, 0.178, 0.042);
      part(block, milk, 0, chest - 0.055, -0.321, 0.084, 0.04, 0.009);
      for (const s of [-1, 1])
        rod(col, [side + s * 0.136, chest + 0.252, -0.086], [s * 0.147, chest - 0.17, 0.13], 0.026);
      const travel = bags[(i + 2) % bags.length];
      part(block, travel, -0.393, 0.397, -0.226, 0.4, 0.64, 0.262, 0, -0.105);
      for (const x of [-0.54, -0.47, -0.4, -0.33, -0.26])
        part(block, travel, x, 0.405, -0.368, 0.018, 0.54, 0.023, 0, -0.105);
      for (const x of [-0.53, -0.257]) {
        part(ball, black, x, 0.059, -0.243, 0.05, 0.056, 0.053);
        rod(0xafbcc2, [x, 0.69, -0.254], [x, 0.965, -0.096], 0.014);
      }
      rod(ink, [-0.54, 0.965, -0.096], [-0.25, 0.965, -0.096], 0.019);
    }
    for (const s of [-1, 1]) {
      const shoulder = [side + s * 0.195, hip + 0.444, 0];
      let elbow = [s * 0.26, hip + 0.21, 0.012 - s * 0.18 * stride],
        hand = [s * 0.26, hip - 0.026, 0.085 - s * 0.267 * stride];
      if (fresh && s < 0) {
        elbow = [-0.34, hip + 0.21, -0.16];
        hand = [-0.397, 0.971, -0.1];
      }
      if (singer && s < 0) {
        elbow = [-0.31, hip + 0.16, 0.16];
        hand = [side - 0.071, head - 0.152, 0.235];
      }
      if (singer && s > 0) {
        elbow = [0.388, hip + 0.325, 0.04];
        hand = [0.54, hip + 0.48 + 0.22 * Math.sin(t * 3), 0.18];
      }
      if (strings) {
        elbow = [s * 0.303, hip + 0.266, 0.195];
        hand = s < 0 ? [-0.43, hip + 0.357, 0.251] : [0.108, hip + 0.135 + 0.097 * Math.sin(t * 12), 0.318];
      }
      if (keys) {
        elbow = [s * 0.223, hip + 0.145, 0.168];
        hand = [s * 0.16 + 0.052 * Math.sin(phase), hip + 0.038 + 0.017 * Math.cos(phase + s), 0.38];
      }
      if (seated) {
        elbow = [s * 0.263, hip + 0.226, 0.09];
        hand = [s * (0.061 + 0.115 * Math.abs(Math.sin(t * 4 + i))), hip + 0.288, 0.32];
      }
      if (grad) {
        const lift = i % 3 === 0 || (s === 1 && i % 3 === 1) ? action : 0;
        elbow = [s * (0.222 + 0.153 * lift), hip + 0.235 + 0.31 * lift, 0.068];
        hand = [s * (0.075 + 0.325 * lift), hip + 0.072 + 0.703 * lift, 0.22];
        if (lift > 0.77)
          for (const k of [-1, 1])
            rod(
              skin,
              [hand[0], hand[1] + 0.018, hand[2]],
              [hand[0] + 0.039 * k, hand[1] + 0.126, hand[2]],
              0.014,
            );
      }
      rod(shirt, shoulder, elbow, grad ? 0.104 : 0.081);
      part(ball, shirt, ...elbow, 0.074, 0.076, 0.075);
      rod(grad ? shirt : skin, elbow, hand, grad ? 0.081 : 0.05);
      part(ball, skin, ...hand, 0.053, 0.066, 0.052);
    }
    if (singer) {
      rod(black, [side - 0.13, head - 0.247, 0.295], [side, head - 0.071, 0.189], 0.022);
      part(ball, 0x474954, side, head - 0.071, 0.184, 0.054, 0.052, 0.057);
    }
    if (strings) {
      part(ball, 0xa6562c, 0.171, hip + 0.154, 0.207, 0.195, 0.236, 0.099);
      part(ball, 0xcc8046, -0.005, hip + 0.192, 0.209, 0.148, 0.166, 0.085);
      part(ball, 0x391c16, 0.06, hip + 0.179, 0.302, 0.068, 0.068, 0.009);
      part(block, 0x492b21, -0.291, hip + 0.303, 0.234, 0.64, 0.072, 0.047, -0.335);
      part(block, brass, -0.61, hip + 0.415, 0.235, 0.144, 0.09, 0.052, -0.335);
      for (let i = 0; i < 4; i++)
        rod(milk, [0.23, hip + 0.105 + i * 0.01, 0.304], [-0.62, hip + 0.398 + i * 0.01, 0.267], 0.002);
    }
    if (keys) {
      part(block, black, 0, 0.899, 0.44, 1.18, 0.102, 0.335);
      for (let j = 0; j < 32; j++) {
        part(block, milk, (j - 15.5) * 0.034, 0.961, 0.41, 0.032, 0.023, 0.166);
        if (j % 7 !== 2 && j % 7 !== 6)
          part(block, black, (j - 15) * 0.034, 0.985, 0.453, 0.017, 0.029, 0.098);
      }
      for (const s of [-1, 1]) rod(black, [s * 0.461, 0.01, 0.44], [-s * 0.42, 0.882, 0.44], 0.025);
    }
  }
  const state = { shot: '', local: 0, update, groups };
  function update(t) {
    for (const g of groups) {
      g.count = 0;
      if (g.material.emissive)
        g.material.emissive.setScalar(state.shot === 'portrait' ? 0.044 : air.dark.value * 0.036);
    }
    if (camera.position.distanceToSquared(new V(346, 2, -266)) < 300 * 300) {
      const stage = local(346, -266, PI / 6);
      for (const [i, role, u, v] of [
        [0, 'voice', 0, -2.25],
        [1, 'guitar', -2.55, 0.1],
        [2, 'keys', 2.35, 0.16],
      ]) {
        const [x, z] = stage(u, v);
        place(x, 1.51, z, (PI * 5) / 6, 1.065);
        actor(i, role, t);
      }
      for (const s of [-1, 1]) {
        const [x, z] = stage(s * 3.96, -1.49);
        place(x, 1.51, z, (PI * 5) / 6);
        part(block, black, 0, 0.43, 0, 0.49, 0.86, 0.46);
        part(ball, 0x454d55, 0, 0.35, 0.228, 0.169, 0.169, 0.022);
        part(ball, 0x737680, 0, 0.671, 0.228, 0.085, 0.085, 0.017);
      }
      for (let j = 0; j < 26; j++) {
        const k = j % 3 === 0 ? 5 : 2,
          r = 15.5 + 0.87 * k + 0.24;
        const a = (-109 + (j % 13) * 8.07 + (j >= 13 ? 2.9 : 0)) * DEG;
        if (Math.abs(Math.cos(a + PI / 3)) > 0.99) continue;
        place(346 + Math.cos(a) * r, 1.47 + k * 0.31, -266 + Math.sin(a) * r, -PI / 2 - a);
        actor(j, 'fan', t);
      }
    }
    if (state.shot === 'arrive' || state.shot === 'enter') {
      const enter = state.shot === 'enter';
      for (let i = 0; i < 8; i++) {
        const u = (enter ? 139 : 190) - Math.floor(i / 2) * 3.45 - 1.52 * state.local;
        const v = [-1.47, 1.17, -3.31, 0.48, -0.51, 3.04, -2.4, 1.88][i] * (enter ? 1 : 1.37);
        const [x, z] = axisPoint(u, v);
        place(x, ground(x, z) + 0.025, z, -PI / 2 - AX.angle, 0.96 + (i % 4) * 0.028);
        actor(i, 'new', t);
      }
    }
    if (state.shot === 'portrait') {
      const [x, z] = axisPoint(19.6, 0),
        base = ground(x, z);
      const pose = clamp((state.local - 1.15) / 1.15, 0, 1);
      for (let j = 0; j < 3; j++) {
        const [x, z] = axisPoint(20.9 - j * 1.1, 0);
        place(x, base, z, PI / 2 - AX.angle);
        part(block, 0x57453f, 0, j * 0.166 - 0.057, 0, 12.66, j * 0.332 + 0.095, 1.098);
        part(block, 0xbca37f, 0, j * 0.332, 0.5, 12.64, 0.033, 0.088);
        for (let k = 0; k < 15; k++) {
          const i = j * 15 + k,
            [x, z] = axisPoint(20.9 - j * 1.1, (k - 7) * 0.827 + ((j % 2) - 0.5) * 0.36);
          const p = clamp(pose * 1.5 - (i % 7) * 0.074, 0, 1);
          place(x, base + j * 0.332 + 0.029, z, PI / 2 - AX.angle, 0.956 + ((i * 13) % 11) * 0.008);
          actor(i, 'grad', t, p * p * (3 - 2 * p));
        }
      }
    }
    for (const g of groups) {
      g.visible = g.count > 0;
      if (g.count) {
        g.instanceColor.needsUpdate = true;
        g.instanceMatrix.needsUpdate = true;
      }
    }
  }
  return state;
}
