// Paint in metres, in the same local frame as the goalposts. The baked ground
// stays in use at aerial scales where the line width drops below a pixel.
function pitchSize(r, b) {
  return [Math.min(31, r - 11), Math.min(51, b - 12)];
}
function pitchShader() {
  const fields = D.tracks
    .map(([x, z, r, b, deg]) => {
      const c = Math.cos(deg * DEG),
        s = Math.sin(deg * DEG),
        size = pitchSize(r, b);
      return `{
    vec2 origin=metres-vec2(${x - X}.,${Z + H - z}.);
    if(max(abs(origin.x),abs(origin.y))<78.) {
      vec2 pt=mat2(${c},${-s},${s},${c})*vec2(origin.x,-origin.y);
      rgb=paintPitch(rgb,pt,vec2(${size[0]}.,${size[1]}.),px);
    }
  }`;
    })
    .join('\n');
  return `
 vec3 paintPitch(vec3 rgb,vec2 p,vec2 bound,float px){
    vec2 q=abs(p),edge=bound-q;
    float margin=min(edge.x,edge.y);
    if(margin< -2.72)return rgb;
    float aa=clamp(.44*px,.007,.23);
    float band=sin(p.y*18.849556/bound.y);
    vec3 grass=mix(vec3(.088,.276,.071),vec3(.126,.342,.083),smoothstep(-.024,.024,band));
    grass=mix(vec3(.047,.258,.134),grass,smoothstep(-.09,.05,margin));
    float d=abs(margin),penaltySpot=length(vec2(q.x,edge.y-11.));
    if(margin>=-.065){
      float center=length(q);
      d=min(d,min(q.y,abs(center-9.15)));
      d=min(d,min(center,penaltySpot)-.086);
      d=min(d,abs(length(edge)-1.));
      d=min(d,abs(max(q.x-9.16,edge.y-5.5)));
      d=min(d,abs(max(q.x-20.16,edge.y-16.5)));
      if(edge.y>16.5)d=min(d,abs(penaltySpot-9.15));
    }
    float stripe=1.-smoothstep(max(0.,.062-aa),.062+aa,d);
    vec3 paint=mix(grass,vec3(.936,.939,.777),stripe);
    float support=length(vec2(q.x-3.66,edge.y+clamp(-edge.y,0.,2.05)));
    paint*=1.-.35*(1.-smoothstep(.045,.25,support));
    float fade=smoothstep(-2.72,-1.52,margin)*(1.-smoothstep(.34,.89,px));
    return mix(rgb,paint,fade);
 }
 vec3 pitches(vec3 rgb,vec2 metres){
    float px=length(fwidth(metres));
    if(px<.89){${fields}}
    return rgb;
 }`;
}
// Actual net strands in a shared line buffer: roof, sloping back, sides and the
// laced tapered nets hanging from each ring. Court dimensions match terrain.py.
function buildSports() {
  const net = [],
    rim = new T.TorusGeometry(0.23, 0.021, 7, 24),
    post = new T.CylinderGeometry(1, 1, 1, 10),
    panel = lambert('#c5e2e6', { transparent: true, opacity: 0.48, depthWrite: false }),
    white = '#faf9ee';
  for (const [x, z, r, b, angle] of D.tracks) {
    const a = angle * DEG,
      f = local(x, z, a);
    for (const s of [-1, 1]) {
      const [, l] = pitchSize(r, b),
        pt = (u, h, d) => {
          const [x, z] = f(u, s * (l + d));
          return [x, ground(x, z) + h + 0.009, z];
        },
        bar = (p, q, w) => {
          const d = new V(...q).sub(new V(...p)),
            mid = new V(...p).lerp(new V(...q), 0.5),
            rot = new T.Euler().setFromQuaternion(
              new T.Quaternion().setFromUnitVectors(new V(0, 1, 0), d.clone().normalize()),
              'YXZ',
            );
          instance(post, plain, white, ...mid.toArray(), w, d.length(), w, -rot.y, rot.x, rot.z);
        };
      for (const side of [-1, 1]) {
        const p = (h, d) => pt(side * 3.66, h, d);
        bar(p(0, 0), p(2.44, 0), 0.061);
        bar(p(0, 0), p(0, 2.05), 0.044);
        bar(p(2.44, 0), p(2.44, 0.92), 0.038);
        bar(p(2.44, 0.92), p(0, 2.05), 0.034);
        bar(p(1.94, 0), p(2.44, 0.67), 0.028);
        for (let i = 0; i <= 16; i++) net.push(...p(0, (i / 16) * 2.05), ...p(2.44, (i / 16) * 0.92));
      }
      bar(pt(-3.66, 2.44, 0), pt(3.66, 2.44, 0), 0.062);
      bar(pt(-3.66, 0, 2.05), pt(3.66, 0, 2.05), 0.046);
      for (let j = 0; j <= 56; j++) {
        const u = -3.66 + (j * 7.32) / 56;
        net.push(...pt(u, 2.44, 0), ...pt(u, 2.44, 0.92), ...pt(u, 2.44, 0.92), ...pt(u, 0, 2.05));
      }
      for (let j = 0; j <= 20; j++) {
        const h = (j / 20) * 2.44,
          d = 2.05 - (j / 20) * 1.13;
        for (const side of [-3.66, 3.66]) net.push(...pt(side, h, 0), ...pt(side, h, d));
        net.push(...pt(-3.66, h, d), ...pt(3.66, h, d));
        if (j < 8) net.push(...pt(-3.66, 2.44, 0.115 * j), ...pt(3.66, 2.44, 0.115 * j));
      }
    }
  }
  for (const [x, z, angle] of D.courts) {
    const a = (90 - angle) * DEG,
      y = ground(x, z),
      f = local(x, z, a),
      F = blockAt(x, z, a, y);
    for (const k of [-1, 1]) {
      F('#275d65', 0, 0.28, k * 14.04, 0.83, 0.5, 1.32);
      F('#27656b', 0, 1.73, k * 14.14, 0.22, 3.31, 0.24);
      F('#2a6f76', 0, 3.34, k * 13.41, 0.19, 0.2, 1.65);
      F('#27656b', 0, 2.83, k * 13.43, 0.14, 0.15, 1.78, plain, k * 0.66);
      F('#ffffff', 0, 3.47, k * 12.62, 1.83, 1.07, 0.05, panel);
      for (const [w, h, m] of [
        [1.8, 1.05, 3.47],
        [0.6, 0.45, 3.285],
      ])
        for (const s of [-1, 1]) {
          F(white, (s * w) / 2, m, k * 12.58, 0.049, h, 0.045);
          F(white, 0, m + (s * h) / 2, k * 12.58, w, 0.048, 0.04);
        }
      const [px, pz] = f(0, k * 12.25);
      instance(rim, plain, '#ec4917', px, y + 3.05, pz, 1, 1, 1, 0, PI / 2);
      F('#e84212', 0, 3.05, k * 12.525, 0.115, 0.07, 0.19);
      const lace = (i, h) => [
        px + Math.cos((i * PI) / 6) * (0.23 - h * 0.24),
        y + 3.05 - h,
        pz + Math.sin((i * PI) / 6) * (0.23 - h * 0.24),
      ];
      for (let i = 0; i < 12; i++) for (const s of [-1, 1]) net.push(...lace(i, 0), ...lace(i + s, 0.39));
    }
  }
  const geom = new T.BufferGeometry();
  geom.setAttribute('position', new T.Float32BufferAttribute(net, 3));
  scene.add(
    new T.LineSegments(
      geom,
      new T.LineBasicMaterial({ color: 0xf7fff6, transparent: true, opacity: 0.68 }),
    ),
  );
}
