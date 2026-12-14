// Instanced botanical meshes. Every LOD uses opaque geometry, including the distant skyline.
function buildForest() {
  const colors = [
    ['#a7ca66', '#477c3b', '#89a14a', '#678878'],
    ['#badd65', '#7fa941', '#f4b62c', '#998379'],
    ['#679659', '#35735b', '#446e51', '#547565'],
    ['#aecf66', '#81a945', '#d1a848', '#827364'],
    ['#ffb4c5', '#749e44', '#d8572e', '#977765'],
  ];
  // Poly Haven CC0, Shrub 01–04. Cross sections from measured silhouettes and
  // left / midrib / right reflectance, in order from petiole to tip. No image planes.
  const scans = [
    [
      [0.444, 0.935, 0.981, 0.942, 0.935, 0.966, 0.834, 1.004, 1.033, 0.958],
      [0.876, 0.895, 0.938, 0.84, 1.025, 1.024, 0.996, 1.098, 1.078, 1.17],
      [0.982, 0.885, 0.927, 0.796, 0.977, 0.994, 1.033, 1.107, 1.085, 1.183],
      [0.887, 0.914, 0.929, 0.816, 1.013, 1.02, 1.074, 1.089, 1.07, 1.16],
      [0.731, 0.885, 0.93, 0.817, 0.974, 0.978, 1.033, 1.073, 1.054, 1.161],
      [0.578, 0.917, 0.947, 0.851, 0.979, 0.999, 1.015, 1.081, 1.064, 1.173],
      [0.345, 0.911, 0.943, 0.866, 0.979, 0.991, 1.004, 1.124, 1.067, 1.066],
    ],
    [
      [0.885, 0.941, 0.968, 0.86, 1.154, 1.109, 1.276, 1.266, 1.25, 1.11],
      [0.99, 0.934, 0.961, 0.86, 1.045, 1.049, 1.06, 1.139, 1.133, 1.061],
      [0.969, 0.867, 0.9, 0.812, 1.002, 1.02, 0.981, 1.063, 1.068, 0.954],
      [0.899, 0.838, 0.866, 0.793, 0.973, 1.0, 0.985, 1.047, 1.05, 1.03],
      [0.741, 0.86, 0.881, 0.829, 0.939, 0.958, 0.92, 1.03, 1.022, 1.027],
      [0.612, 0.873, 0.881, 0.881, 0.945, 0.953, 0.934, 0.982, 0.982, 0.931],
      [0.385, 0.883, 0.877, 0.984, 0.952, 0.948, 0.905, 0.946, 0.931, 0.944],
    ],
    [
      [0.183, 1.016, 1.01, 1.043, 1.115, 1.084, 1.163, 1.211, 1.142, 1.106],
      [0.462, 0.958, 0.963, 0.94, 1.153, 1.076, 1.096, 1.046, 0.961, 1.001],
      [0.827, 1.032, 1.02, 1.031, 1.171, 1.123, 1.143, 1.023, 0.933, 0.951],
      [0.971, 0.959, 0.918, 0.891, 1.033, 1.051, 1.046, 1.164, 1.121, 1.165],
      [1.0, 0.89, 0.872, 0.834, 0.897, 0.988, 0.965, 1.056, 1.097, 1.135],
      [0.923, 0.975, 0.957, 0.937, 0.883, 1.021, 1.013, 0.954, 1.036, 1.06],
      [0.644, 0.856, 0.756, 0.728, 0.991, 1.048, 1.066, 0.895, 0.838, 0.854],
    ],
    [
      [0.347, 1.316, 1.108, 1.224, 1.216, 1.182, 1.191, 1.108, 1.116, 1.204],
      [0.693, 0.902, 0.95, 0.865, 1.064, 1.101, 1.089, 1.013, 1.034, 1.079],
      [0.901, 0.945, 0.983, 0.899, 1.107, 1.075, 1.09, 0.97, 0.985, 1.002],
      [0.97, 0.967, 1.009, 0.886, 1.023, 0.982, 1.005, 0.922, 0.945, 0.925],
      [0.891, 1.1, 1.104, 1.175, 1.052, 1.043, 1.095, 0.913, 0.923, 0.928],
      [0.723, 1.086, 1.138, 1.16, 1.021, 1.046, 1.055, 0.978, 1.024, 1.033],
      [0.495, 0.93, 0.978, 1.004, 0.893, 0.797, 0.892, 0.857, 0.909, 0.913],
    ],
    [
      [0.573, 1.011, 1.003, 0.935, 1.128, 1.097, 1.157, 1.014, 1.048, 0.755],
      [0.927, 0.985, 1.007, 0.843, 1.045, 1.037, 1.054, 1.025, 1.051, 0.956],
      [0.963, 0.998, 1.018, 0.94, 1.003, 1.006, 1.04, 1.017, 1.039, 0.967],
      [0.899, 0.994, 1.01, 1.01, 0.999, 1.005, 1.09, 1.015, 1.026, 0.953],
      [0.716, 0.958, 0.978, 1.022, 0.975, 0.983, 1.039, 0.983, 0.985, 1.042],
      [0.569, 0.959, 0.961, 1.037, 0.987, 0.977, 1.131, 0.904, 0.915, 0.919],
      [0.394, 0.964, 0.958, 1.03, 0.947, 0.94, 0.993, 0.905, 0.906, 0.917],
    ],
  ];
  const groups = [],
    last = new V(1e4, 0, 0),
    mat = new T.Matrix4();
  // Root, fork and leaf tip flex by different amounts in the same travelling gust.
  function material(wood) {
    const m = lambert(wood ? '#795e48' : 0xffffff, { vertexColors: !wood, side: T.DoubleSide });
    // The forest combines snow and wind itself. Keep the generic snow hook off it.
    m.userData.ownsSeasonShader = true;
    m.onBeforeCompile = (shader) => {
      Object.assign(shader.uniforms, { breeze: air.wind, treeTime: air.clock, treeSeason: seasonValue });
      shader.vertexShader =
        'attribute vec2 mobility; uniform float breeze,treeTime; varying vec3 leafPosition; varying float frost; attribute vec2 midrib; varying vec2 vein;\n' +
        shader.vertexShader.replace(
          '#include <begin_vertex>',
          `#include <begin_vertex>
        // Phase travels across the ground in the same direction as wind-borne leaves.
        vec2 axis=vec2(.982,.189);
        vec2 origin=instanceMatrix[3].xz;
        float along=dot(origin,axis);
        float across=dot(origin,vec2(-axis.y,axis.x));
        float delay=treeTime-.071*along;
        float phase=delay*1.87+.24*sin(.16*across)+.18*sin(.45*along);
        float pulse=.5+.5*sin(delay*.91+.18*sin(.04*across));
        float gust=.52+.47*pulse+(.28+.28*pulse)*sin(phase)+.115*sin(phase*1.78+.46);
        float strength=breeze/1.48;
        float h=max(0.,position.y-.12);
        float tail=mobility.x;
        float blade=mobility.y;
        float twist=position.x*2.17+position.z*1.63;
        float ripple=sin(phase*2.18+twist+.74*h-1.8*tail);
        float skirt=tail*(.55*gust+.14*ripple+.06*sin(phase*3.2+twist));
        float bend=h*h*.047*gust + .048*min(h,1.)*length(position.xz)*ripple;
        float flap=sin(phase*5.22+twist*5.4+2.75*position.y);
        float front=strength*(bend+skirt+.019*blade*flap);
        float lateral=strength*(.030*h*sin(phase*1.31)+.108*tail*ripple+.012*blade*flap);
        // Each mesh has a random yaw. Undo it so neighbouring trees bend downwind together.
        vec2 windWorld=axis*front+vec2(-axis.y,axis.x)*lateral;
        vec2 xBasis=normalize(instanceMatrix[0].xz);
        transformed.xz+=vec2(dot(xBasis,windWorld),dot(vec2(-xBasis.y,xBasis.x),windWorld));
        transformed.y+=strength*strength*(.22*tail*gust*gust-.004*h*h*h*gust*gust)
                     +blade*(.003+strength*.031)*flap;
        vein=midrib;leafPosition=position*vec3(6.,8.,6.)+vec3(instanceMatrix[3].x*.21,0.,instanceMatrix[3].z*.17);
        frost=smoothstep(.1,.68,normal.y+.09*position.y);`,
        );
      if (!wood)
        shader.fragmentShader =
          `uniform float treeSeason;varying float frost;varying vec3 leafPosition;varying vec2 vein;
        float fleck(vec3 p){
          vec3 c=floor(p),q=fract(p);q=q*q*(3.-2.*q);
          vec4 h=dot(c,vec3(1.,57.,113.))+vec4(0.,1.,57.,58.);
          vec4 v=mix(fract(sin(h)*7845.462),fract(sin(h+113.)*7845.462),q.z);
          return mix(mix(v.x,v.y,q.x),mix(v.z,v.w,q.x),q.y);
        }\n` +
          shader.fragmentShader.replace(
            '#include <color_fragment>',
            `#include <color_fragment>
        float widthX=fwidth(vein.x);
        float veining=1.0-smoothstep(.04,.5,widthX);
        float edge=abs(vein.x);
        float rachis=1.-smoothstep(.015,.046+widthX,edge);
        float branch=abs(fract(vein.y*8.-edge*1.55+.5)-.5);
        float secondary=1.-smoothstep(.02,.085+widthX,branch);
        diffuseColor.rgb+=veining*(rachis*.65+.26*secondary)*(1.-edge)*vec3(.16,.178,.043);
        float detail=1.-smoothstep(.18,1.0,length(fwidth(leafPosition)));
        float dapples=(fleck(leafPosition*1.9)-.5)*.72+detail*(fleck(leafPosition*5.6)-.5)*.86;
        diffuseColor.rgb*=1.+dapples*vec3(1.18,.98,.78);
        if(treeSeason>2.5)diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.83,.90,.99),frost*.96);`,
          );
      if (!wood)
        shader.fragmentShader = shader.fragmentShader.replace(
          '#include <opaque_fragment>',
          `
        float lightThrough=pow(1.-abs(dot(normal,normalize(vViewPosition))),2.);
        outgoingLight+=diffuseColor.rgb*(.18+.20*lightThrough)*min(1.,.04+length(reflectedLight.indirectDiffuse)*2.04);
        #include <opaque_fragment>`,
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
    const buffer = () => ({ p: [], i: [], c: [], m: [], v: [] }),
      crown = buffer(),
      wood = buffer();
    function vert(g, p, light, flex = 0, blink = 0) {
      g.p.push(p.x, p.y, p.z);
      g.m.push(flex, blink);
      g.v.push(0, 0);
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
    // The tip curves down, the midrib lifts the centre, each side twists independently.
    function blade(p, a, dy, len, width, tone, hang = 0, fine = false) {
      const along = vec(a, Math.sqrt(Math.max(0.005, 1 - dy * dy)) * len, dy * len);
      const side = vec(a + PI / 2, width);
      const tilt = (random() - 0.5) * 1.5,
        bow = random() * 0.48 + 0.08;
      const scan = scans[kind],
        first = crown.p.length / 3;
      function point(t, u, shade, profile, ix) {
        const q = p.clone().addScaledVector(along, t).addScaledVector(side, u);
        q.y += width * (Math.sin(t * PI) * bow + u * (tilt + t * 0.46) - 0.37 * Math.abs(u));
        const i = vert(crown, q, tone * shade, hang, t);
        crown.v[i * 2] = u;
        crown.v[i * 2 + 1] = t;
        if (profile) for (let k = 0; k < 3; k++) crown.c[i * 3 + k] *= profile[1 + ix * 3 + k];
        return i;
      }
      point(0, 0, 0.69);
      if (fine) {
        let prev;
        for (let j = 1; j <= 7; j++) {
          const row = scan[j - 1],
            base = crown.p.length / 3;
          for (let k = 0; k < 3; k++)
            point(j / 8, (k - 1) * row[0], 0.85 + j * 0.045 + (k === 1 ? 0.06 : 0), row, k);
          if (!prev) crown.i.push(first, base, base + 1, first, base + 1, base + 2);
          else
            for (let h = 0; h < 2; h++)
              crown.i.push(prev + h, base + h, base + h + 1, prev + h, base + h + 1, prev + h + 1);
          prev = base;
        }
        const tip = point(1, 0, 1.26);
        crown.i.push(prev, tip, prev + 1, prev + 1, tip, prev + 2);
      } else if (close || (mid && !hang)) {
        // Preserve the rounded shoulder and pointed tip beyond the close-up level.
        const lower = scan[1],
          upper = scan[4];
        const bl = point(0.25, -lower[0], 0.83, lower, 0),
          br = point(0.25, lower[0], 1, lower, 2);
        const tl = point(0.625, -upper[0], 0.98, upper, 0),
          tr = point(0.625, upper[0], 1.09, upper, 2);
        const tip = point(1, 0, 1.22),
          c = point(0.46, 0, 1.07, scan[3], 1);
        crown.i.push(first, bl, c, bl, tl, c, tl, tip, c, tip, tr, c, tr, br, c, br, first, c);
      } else {
        const l = point(0.43, -1, 0.87),
          tip = point(1, 0, 1.33),
          r = point(0.49, 1, 1.1);
        if (close || mid) {
          const c = point(0.51, 0, 1.07);
          crown.i.push(first, l, c, l, tip, c, tip, r, c, r, first, c);
        } else crown.i.push(first, l, tip, tip, r, first);
      }
    }
    const tip = pine ? 3.5 : fan ? 3.22 : 2.74;
    // Pin the buried section and the exposed collar. Without this extra ring
    // the first moving trunk segment also displaces pixels at soil level.
    let trunk = new V(0, 0.11, 0);
    limb(new V(0, -0.26, 0), trunk, .118, .108);
    for (let k = 1; k <= 4; k++) {
      let t = k / 4,
        to = vec(k, 0.057 * t, 0.13 + tip * t * 0.86);
      limb(trunk, to, (k === 1 ? 0.108 : 0.078) * (1 - (k - 1) / 4), 0.078 * (1 - t) + 0.006);
      trunk = to;
    }
    if (lod)
      for (let j = 0; j < 5; j++) {
        const angle = j * 2.399 + kind;
        limb(vec(angle, 0.013, 0.11), vec(angle, 0.23, -0.04), 0.048, 0.025);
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
      const tone = 0.61 + 0.46 * t + 0.21 * random(),
        sprays = close ? 18 : mid ? 9 : 5;
      for (let j = 0; j < sprays; j++) {
        const theta = a + 2.39996 * j + random() * 0.46,
          vy = 0.94 - (1.91 * (j + 0.16)) / sprays;
        const radius = size * (0.87 + 0.28 * random());
        const outer = top
          .clone()
          .add(vec(theta, radius * Math.sqrt(1 - vy * vy), radius * vy * (pine ? 0.56 : 1)));
        const start = top.clone().lerp(fork, 0.18);
        if (lod) limb(start, outer, close ? 0.006 : 0.009, 0.002);
        const blades = close ? 16 : mid ? 10 : 6;
        for (let l = 0; l < blades; l++) {
          const along = (l + random() * 0.66) / blades;
          const root = start.clone().lerp(outer, 0.08 + 0.92 * along);
          const az = theta + (l % 2 ? 1 : -1) * (0.48 + random() * 1.34) + 0.5 * vy;
          const len = (close ? 0.126 : mid ? 0.179 : 0.285) * (0.73 + 0.59 * random()) * (pine ? 1.32 : 1);
          const width = len * (close ? 0.295 : mid ? 0.345 : 0.428) * (pine ? 0.48 : willow ? 0.65 : 1);
          const dir = pine ? -0.62 + 0.46 * random() : clamp(vy * 0.54 + random() * 0.98 - 0.28, -0.92, 0.94);
          blade(
            root,
            az,
            dir,
            len,
            width,
            tone * (0.74 + 0.54 * random() + vy * 0.23 + 0.12 * along),
            0,
            close && l % 3 === 0,
          );
        }
      }
      if (willow && t < 0.91) {
        for (let k = 0; k < (close ? 10 : mid ? 5 : 2); k++) {
          const theta = a + (random() - 0.5) * 0.85,
            fall = Math.min(h + 0.22, 1.15 + random() * 1.36);
          let prev = top.clone().add(vec(theta, 0.17 + random() * 0.29, 0.08 + random() * 0.16));
          limb(top, prev, 0.0065, 0.003);
          const head = prev.clone(),
            segments = close ? 8 : mid ? 5 : 3;
          for (let q = 1; q <= segments; q++) {
            const t = q / segments,
              from = (q - 1) / segments;
            const p = head.clone().add(vec(theta, 0.24 * Math.sin(Math.sqrt(t) * PI * 0.74), -t * fall));
            limb(prev, p, 0.005, 0.003, from * from, t * t);
            if (!lod) blade(prev, theta + q * 1.7, -0.94, 0.76, 0.14, tone, from * from);
            else
              for (let m = 0; m < (close ? 4 : 2); m++) {
                const fraction = random(), pt = prev.clone().lerp(p, fraction);
                blade(
                  pt,
                  theta + (m % 2 ? 1 : -1) * (1.3 + random()),
                  -0.72 - random() * 0.26,
                  mid ? 0.215 : 0.1 + random() * 0.109,
                  mid ? 0.026 : 0.012 + random() * 0.011,
                  tone * (1.23 - t * 0.27),
                  from * from + (t * t - from * from) * fraction,
                  close && m === 0,
                );
              }
            prev = p;
          }
        }
      }
    }
    function geometry(g) {
      const a = createGeometry(g.p, null, g.i);
      a.setAttribute('midrib', new T.Float32BufferAttribute(g.v, 2));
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
    frustum.setFromProjectionMatrix(mat.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse));
    for (const g of groups) g.n = 0;
    for (const t of trees) {
      ball.center.set(t.x, t.y + 6, t.z);
      ball.radius = 15 + last.distanceTo(ball.center) * 0.03;
      if (!frustum.intersectsSphere(ball)) continue;
      const d2 = last.distanceToSquared(ball.center) * Math.min(1.35, (fov / 50) ** 2);
      t.lod = d2 < (t.lod === 2 ? 33 : 28) ** 2 ? 2 : d2 < (t.lod >= 1 ? 131 : 111) ** 2 ? 1 : 0;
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
