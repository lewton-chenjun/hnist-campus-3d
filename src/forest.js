// Instanced botanical meshes. Every LOD uses opaque geometry, including the distant skyline.
function buildForest() {
  const colors = [
    ['#a7ca66', '#50844a', '#89a14a', '#678878'],
    ['#badd65', '#82a949', '#f4b62c', '#998379'],
    ['#679659', '#35735b', '#446e51', '#547565'],
    ['#aecf66', '#75a345', '#d1a848', '#827364'],
    ['#ffb4c5', '#749e44', '#d8572e', '#977765'],
  ];
  const groups = [],
    last = new V(1e4, 0, 0),
    mat = new T.Matrix4();
  // Root, fork and leaf tip flex by different amounts in the same travelling gust.
  function material(wood) {
    const m = lambert(wood ? '#795e48' : 0xffffff, { vertexColors: !wood, side: T.DoubleSide });
    m.onBeforeCompile = (shader) => {
      Object.assign(shader.uniforms, { breeze: air.wind, treeTime: air.clock, treeSeason: seasonValue });
      shader.vertexShader =
        'attribute vec2 mobility; uniform float breeze,treeTime; varying vec3 leafPosition; varying float frost;\n' +
        shader.vertexShader.replace(
          '#include <begin_vertex>',
          `#include <begin_vertex>
        float p=treeTime*1.73+dot(instanceMatrix[3].xz,vec2(.098,.058));
        float gust=sin(p)+.34*sin(p*1.81+position.y*.4);
        float compliance=max(0.,position.y-.58);
        float hang=mobility.x;
        float flex=sin(p*1.46+position.x*2.+position.z*1.8);
        transformed.x+=breeze*(compliance*compliance*.016*(gust+.35)+hang*.153*flex);
        transformed.z+=breeze*(.025*compliance*sin(p*1.2)+.067*hang*gust);
        transformed.y+=mobility.y*(.007+breeze*.019)*sin(p*3.26+position.z*15.+position.x*7.);
        leafPosition=position*vec3(6.,8.,6.)+vec3(instanceMatrix[3].x*.21,0.,instanceMatrix[3].z*.17);
        frost=smoothstep(.1,.68,normal.y+.09*position.y);`,
        );
      if (!wood)
        shader.fragmentShader =
          `uniform float treeSeason;varying float frost;varying vec3 leafPosition;
        float fleck(vec3 p){
          vec3 c=floor(p),q=fract(p);q=q*q*(3.-2.*q);
          vec4 h=dot(c,vec3(1.,57.,113.))+vec4(0.,1.,57.,58.);
          vec4 v=mix(fract(sin(h)*7845.462),fract(sin(h+113.)*7845.462),q.z);
          return mix(mix(v.x,v.y,q.x),mix(v.z,v.w,q.x),q.y);
        }\n` +
          shader.fragmentShader.replace(
            '#include <color_fragment>',
            `#include <color_fragment>
        float detail=1.-smoothstep(.18,1.0,length(fwidth(leafPosition)));
        float dapples=(fleck(leafPosition*1.9)-.5)*.72+detail*(fleck(leafPosition*5.6)-.5)*.86;
        diffuseColor.rgb*=1.+dapples*vec3(1.18,.98,.78);
        if(treeSeason>2.5)diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.83,.90,.99),frost*.96);`,
          );
    };
    m.customProgramCacheKey = () => (wood ? 'forestWood' : 'forestLeaf');
    return m;
  }
  const bark = material(true),
    leaf = material(false);
  function model(kind, lod) {
    const pine = kind === 2,
      willow = kind === 3,
      fan = kind === 1,
      close = lod === 2,
      mid = lod === 1;
    let seed = 19223 + kind * 1237;
    const random = () => (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296;
    const buffer = () => ({ p: [], i: [], c: [], m: [] }),
      crown = buffer(),
      wood = buffer();
    function vert(g, p, light, flex = 0, blink = 0) {
      g.p.push(p.x, p.y, p.z);
      g.m.push(flex, blink);
      if (g === crown) g.c.push(light * (0.95 + blink * 0.104), light, light * (0.98 - blink * 0.12));
      return g.p.length / 3 - 1;
    }
    const vec = (a, r, h = 0) => new V(Math.cos(a) * r, h, Math.sin(a) * r);
    function limb(a, b, r, tip = r * 0.6, f1 = 0, f2 = 0) {
      const dir = b.clone().sub(a).normalize(),
        u = new V(0, 0, 1).cross(dir).normalize(),
        v = dir.clone().cross(u);
      const start = wood.p.length / 3,
        n = r > 0.039 ? 7 : 3;
      for (let j = 0; j < n; j++) {
        const phi = (j * PI * 2) / n,
          d = u.clone().multiplyScalar(Math.cos(phi)).addScaledVector(v, Math.sin(phi));
        vert(wood, a.clone().addScaledVector(d, r), 0, f1);
        vert(wood, b.clone().addScaledVector(d, tip), 0, f2);
        const k = start + j * 2,
          l = start + ((j + 1) % n) * 2;
        wood.i.push(k, l, l + 1, k, l + 1, k + 1);
      }
    }
    // Closed lobes with uneven outlines and darker undersides give the crown depth.
    function lobe(p, rx, ry, rz, tone, n = 6, rings = 2) {
      let start = vert(crown, p.clone().add(vec(random() * 6, 0.23 * rx, -ry * 0.91)), tone * 0.43),
        base = start + 1;
      for (let j = 0; j < rings; j++) {
        const h = ((j + 1) * 2) / (rings + 1) - 1;
        for (let k = 0; k < n; k++) {
          const a = ((k + j * 0.4) * 2 * PI) / n,
            s = (0.72 + 0.55 * random()) * Math.sqrt(1 - h * h);
          const o = p
            .clone()
            .add(new V(Math.cos(a) * rx * s, (h + 0.36 * random() - 0.18) * ry, Math.sin(a) * rz * s));
          let d = vert(crown, o, tone * (0.78 + h * 0.31 + random() * 0.13)),
            e = base + j * n + ((k + 1) % n);
          if (j === 0) crown.i.push(start, d, e);
          else crown.i.push(d - n, d, e, e, e - n, d - n);
        }
      }
      let end = vert(crown, p.clone().add(vec(random() * 6, 0.24 * rz, ry * 0.92)), tone * 1.19);
      for (let k = 0; k < n; k++) crown.i.push(end, end - n + ((k + 1) % n), end - n + k);
    }
    // A folded lanceolate blade, with its midrib lifted off the edge plane.
    function blade(p, a, dy, len, width, tone, hang = 0) {
      const d = vec(a, Math.sqrt(Math.max(0.015, 1 - dy * dy)) * len, dy * len),
        w = vec(a + PI / 2, width);
      w.y = (random() - 0.5) * width;
      const m = p.clone().addScaledVector(d, 0.52),
        i = vert(crown, p, tone * 0.75, hang);
      vert(crown, m.clone().add(w), tone, hang, 0.53);
      vert(crown, p.clone().add(d), tone * 1.32, hang, 1);
      vert(crown, m.clone().sub(w), tone * 1.04, hang, 0.58);
      if (close) {
        m.y += width * 0.53;
        vert(crown, m, tone * 1.12, hang, 0.35);
        crown.i.push(i, i + 1, i + 4, i + 1, i + 2, i + 4, i + 2, i + 3, i + 4, i + 3, i, i + 4);
      } else crown.i.push(i, i + 1, i + 2, i, i + 2, i + 3);
    }
    const tip = pine ? 3.5 : fan ? 3.22 : 2.74;
    let trunk = new V(0, -0.26, 0);
    for (let k = 1; k <= 4; k++) {
      let t = k / 4,
        to = vec(k, 0.057 * t, 0.13 + tip * t * 0.86);
      limb(trunk, to, 0.078 * (1 - (k - 1) / 4), 0.078 * (1 - t) + 0.006);
      trunk = to;
    }
    const count = pine ? 21 : 15;
    const nodes = Array.from({ length: count }, (_, j) => {
      const t = (j + 0.4) / count,
        a = j * 2.39996 + kind + 0.24 * random();
      const h = pine ? 0.82 + 2.67 * t : fan ? 1.25 + 1.77 * t : 1.22 + 1.44 * t;
      const spread =
        (pine
          ? 0.69 * (1 - t)
          : fan
            ? 0.25 + 0.48 * t
            : (willow ? 0.87 : 0.74) * Math.sin((0.15 + t * 0.82) * PI)) *
        (0.91 + 0.17 * random());
      return { t, a, h, spread, size: pine ? 0.52 * (1 - t) + 0.12 : fan ? 0.39 : willow ? 0.47 : 0.51 };
    });
    for (const [j, { t, a, h, spread, size }] of nodes.entries()) {
      if (!lod && j % 2 === 1) continue;
      const top = vec(a, spread, h),
        root = vec(a, 0, pine ? h + 0.15 : 0.61 + t * 1.36),
        fork = root
          .clone()
          .lerp(top, 0.62)
          .add(vec(a + 1.5, 0.087, pine ? -0.07 : -0.13));
      limb(root, fork, 0.036, 0.019);
      limb(fork, top, 0.02, 0.009);
      const factor = close ? 0.72 : mid ? 0.84 : 1.15,
        tone = 0.71 + t * 0.32 + random() * 0.1;
      lobe(
        top,
        size * factor,
        size * (pine ? 0.68 : 1.08) * factor,
        size * factor,
        tone,
        lod ? 8 : 6,
        lod ? 3 : 2,
      );
      if (lod)
        for (let s = -1; s <= 1; s += 2) {
          const end = top
            .clone()
            .add(vec(a + s * 0.99, size * 0.82, (pine ? -0.11 : 0.19) + random() * 0.16));
          limb(fork, end, 0.012, 0.004);
          lobe(end, size * 0.49, size * (pine ? 0.34 : 0.54), size * 0.49, tone, close ? 7 : 5, 2);
          if (lod)
            for (let b = 0; b < (close ? 57 : 10); b++) {
              const az = random() * PI * 2,
                vy = random() * 1.87 - 0.89;
              const p = end.clone().add(vec(az, size * 0.5 * Math.sqrt(1 - vy * vy), vy * size * 0.5));
              blade(
                p,
                az,
                random() * 1.35 - 0.52,
                0.074 + random() * 0.13,
                pine ? 0.018 : willow ? 0.028 : 0.044,
                tone * (0.79 + 0.52 * random()),
              );
            }
          if (close)
            for (let k = 0; k < 3; k++) {
              const twig = end.clone().add(vec(a + s * 0.8 + k * 2.3, size * 0.55, 0.17));
              limb(end, twig, 0.005, 0.0018);
            }
        }
      for (let k = 0; k < (close ? 158 : mid ? 34 : 0); k++) {
        const angle = random() * 2 * PI,
          e = random() * 1.82 - 0.77,
          r = size * (0.8 + random() * 0.38) * Math.sqrt(Math.max(0.02, 1 - e * e));
        let pos = top.clone().add(vec(angle, r, size * e * (pine ? 0.7 : 1)));
        blade(
          pos,
          angle + random() - 0.5,
          pine ? -0.56 + random() * 0.46 : random() * 1.28 - 0.52,
          (pine ? 0.12 : 0.092) + random() * (mid ? 0.15 : 0.105),
          pine ? 0.022 : willow ? 0.024 : 0.038 + random() * 0.032,
          tone * (0.72 + random() * 0.58 + e * 0.19),
        );
      }
      if (willow && t < 0.91) {
        for (let k = 0; k < (close ? 10 : mid ? 5 : 2); k++) {
          const theta = a + (random() - 0.5) * 0.85,
            fall = Math.min(h + 0.22, 1.15 + random() * 1.36);
          let prev = top.clone().add(vec(theta, 0.25 + random() * 0.27, 0.21 + random() * 0.15));
          limb(top, prev, 0.009, 0.005);
          const head = prev.clone(),
            segments = close ? 8 : mid ? 5 : 3;
          for (let q = 1; q <= segments; q++) {
            const t = q / segments,
              from = (q - 1) / segments;
            const p = head.clone().add(vec(theta, 0.16 * Math.sin(t * PI * 0.8), -t * fall));
            limb(prev, p, 0.005, 0.003, from * from, t * t);
            if (!lod) lobe(p, 0.085, 0.39, 0.075, tone, 4, 1);
            else
              for (let m = 0; m < (close ? 4 : 2); m++) {
                const pt = prev.clone().lerp(p, random());
                blade(
                  pt,
                  theta + (m % 2 ? 1 : -1) * (1.3 + random()),
                  -0.72 - random() * 0.26,
                  mid ? 0.27 : 0.14 + random() * 0.14,
                  mid ? 0.041 : 0.016 + random() * 0.014,
                  tone * (1.23 - t * 0.27),
                  t * t,
                );
              }
            prev = p;
          }
        }
      }
    }
    function geometry(g) {
      const a = createGeometry(g.p, null, g.i);
      a.setAttribute('mobility', new T.Float32BufferAttribute(g.m, 2));
      if (g.c.length) a.setAttribute('color', new T.Float32BufferAttribute(g.c, 3));
      return a;
    }
    return { geom: geometry(crown), wood: geometry(wood) };
  }
  const trees = D.plants.map(([x, z, r, t]) => {
    const y = ground(x, z),
      lakeSide = (x < 150 && x > -70 && z > 49 && z < 363) || onWalk(x, z, 16),
      kind = t === 3 || (lakeSide && rand() < 0.86) ? 3 : t ? 2 : choose([0, 1, 1, 1, 4, 4, 4]),
      scale = r * (kind === 2 ? 0.94 : 0.96 + rand() * 0.13);
    dummy.position.set(x, y, z);
    dummy.rotation.set(0, rand() * 2 * PI, 0);
    dummy.scale.set(scale, r * (0.91 + rand() * 0.25), scale);
    dummy.updateMatrix();
    return { x, y, z, kind, matrix: dummy.matrix.clone(), color: new T.Color(), v: 0.77 + rand() * 0.5 };
  });
  for (let kind = 0; kind < 5; kind++)
    for (const lod of [0, 1, 2]) {
      const { geom, wood } = model(kind, lod),
        n = trees.filter((t) => t.kind === kind).length;
      const canopy = new T.InstancedMesh(geom, leaf, n),
        stem = new T.InstancedMesh(wood, bark, n);
      canopy.frustumCulled = stem.frustumCulled = false;
      scene.add(canopy, stem);
      groups.push({ canopy, stem, kind, lod, n: 0 });
    }
  function tint(q) {
    for (const t of trees) t.color.set(colors[t.kind][q]).multiplyScalar(t.v);
    last.setScalar(1e4);
  }
  tint(1);
  // Only visible trees occupy GPU slots. Swap detailed boughs for sparse
  // sprays at distance with hysteresis so a walking camera won't shimmer.
  const frustum = new T.Frustum(),
    ball = new T.Sphere(),
    prev = new T.Quaternion();
  let fov, aspect;
  function update() {
    if (
      last.distanceToSquared(camera.position) < 2 &&
      prev.angleTo(camera.quaternion) < 0.016 &&
      fov === camera.fov &&
      aspect === camera.aspect
    )
      return;
    last.copy(camera.position);
    prev.copy(camera.quaternion);
    fov = camera.fov;
    aspect = camera.aspect;
    frustum.setFromProjectionMatrix(
      mat.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse),
    );
    for (const g of groups) g.n = 0;
    for (const t of trees) {
      ball.center.set(t.x, t.y + 6, t.z);
      ball.radius = 15 + last.distanceTo(ball.center) * 0.03;
      if (!frustum.intersectsSphere(ball)) continue;
      const d2 = last.distanceToSquared(ball.center);
      t.lod = d2 < (t.lod === 2 ? 56 : 49) ** 2 ? 2 : d2 < (t.lod >= 1 ? 165 : 145) ** 2 ? 1 : 0;
      const g = groups[t.kind * 3 + t.lod],
        i = g.n++;
      g.canopy.setMatrixAt(i, t.matrix);
      g.canopy.setColorAt(i, t.color);
      g.stem.setMatrixAt(i, t.matrix);
    }
    for (const { canopy, stem, n, kind } of groups) {
      stem.visible = n > 0;
      canopy.visible = stem.visible && (seasonValue.value !== 3 || kind === 0 || kind === 2);
      canopy.count = stem.count = n;
      if (n) {
        canopy.instanceMatrix.needsUpdate =
          stem.instanceMatrix.needsUpdate =
          canopy.instanceColor.needsUpdate =
            true;
      }
    }
  }
  return { update, tint, groups };
}
