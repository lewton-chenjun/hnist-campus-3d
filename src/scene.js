// Campus coordinates are metres, with north along -Z. The water level is Y=0.
const T = THREE,
  D = DATA,
  V = T.Vector3,
  PI = Math.PI,
  DEG = PI / 180,
  clamp = T.MathUtils.clamp;
// HEIGHT_SAMPLE_BEGIN
const [X, Z, W, H, step, heights] = D.terrain,
  cols = W / step + 1,
  rows = H / step + 1;
const AX = D.axis,
  stairs = AX.stairs,
  axisCos = Math.cos(AX.angle),
  axisSin = Math.sin(AX.angle);
function axisCoords(x, z) {
  return [(x - AX.x) * axisCos + (z - AX.z) * axisSin, (z - AX.z) * axisCos - (x - AX.x) * axisSin];
}
function axisPoint(u, v = 0) {
  return [AX.x + axisCos * u - axisSin * v, AX.z + axisSin * u + axisCos * v];
}
// Walk height follows the six upper risers down to the crossing.
function upperLanding(u) {
  return 15.84 - clamp(Math.floor((u+149)/.58)+1,0,6)*.15;
}
function stairSurface(u) {
  let count = 0;
  for (const start of stairs.starts)
    count += clamp(Math.floor((u - start) / stairs.tread) + 1, 0, stairs.count);
  return stairs.top + 0.04 - count * stairs.rise;
}
const YF = D.yifu,
  yfCos = Math.cos(YF.angle),
  yfSin = Math.sin(YF.angle),
  yfSteps = YF.stairs;
function yifuPoint(u, v) {
  return [YF.x + u * yfCos - v * yfSin, YF.z + v * yfCos + u * yfSin];
}
function yifuCoords(x, z) {
  return [(x - YF.x) * yfCos + (z - YF.z) * yfSin, (z - YF.z) * yfCos - (x - YF.x) * yfSin];
}
function yifuRise(v) {
  let count = 0;
  for (const [start, n] of yfSteps.runs) count += clamp(Math.floor((v - start) / yfSteps.tread) + 1, 0, n);
  return count * yfSteps.rise;
}
const BR = D.site.bridge;
function mapLocal(x, z, cx, cz, angle) {
  const c = Math.cos(angle),
    s = Math.sin(angle);
  return [(x - cx) * c + (z - cz) * s, (z - cz) * c - (x - cx) * s];
}
function bridgeCoords(x, z) {
  return mapLocal(x, z, BR.x, BR.z, BR.angle);
}
// The stair mesh, walk height and guided entry use the same projected axes.
const HILL = D.hill;
function hillAxis({ start, end, width, base = HILL.top, count = 1 }) {
  const dx = end[0] - start[0],
    dz = end[1] - start[1],
    length = Math.hypot(dx, dz);
  return {
    start,
    width,
    base,
    count,
    length,
    angle: Math.atan2(dz, dx),
    tread: length / count,
    rise: (HILL.top - base) / count,
  };
}
const hillStairs = HILL.runs.map(hillAxis),
  hillWalks = [HILL.ridge, HILL.link].flatMap((p) =>
    p.slice(1).map((end, i) => hillAxis({ start: p[i], end, width: 1.7 })),
  );
function hillHeight(x, z) {
  for (const run of hillStairs) {
    const [u, v] = mapLocal(x, z, ...run.start, run.angle);
    if (u >= 0 && u <= run.length && Math.abs(v) <= run.width / 2)
      return run.base + run.rise * Math.min(run.count, 1 + Math.floor(u / run.tread));
  }
  for (const walk of hillWalks) {
    const [u, v] = mapLocal(x, z, ...walk.start, walk.angle);
    if (u >= -0.1 && u <= walk.length + 0.1 && Math.abs(v) <= walk.width / 2) return HILL.top;
  }
  const [a, b] = HILL.ridge[2],
    [c, d] = HILL.ridge[4];
  if (Math.hypot(x - a, z - b) < 2.25 || (Math.abs(x - c) < 2.1 && Math.abs(z - d) < 2.45)) return HILL.top;
}
// Centre-line sampling for the piled walk and the pond bridge. The same height
// function is used by foot travel, the deck mesh, route ribbons and bicycles.
const WF = D.waterfront;
function lakeLevel(z) {
  return 1.12 + 1.29 * clamp((-z - 38) / 88, 0, 1) + 2.19 * clamp((-z - 138) / 141, 0, 1);
}
const shoreLegs = D.site.walk.slice(1).map(([u, v], i) => {
  const [x, z] = D.site.walk[i],
    dx = u - x,
    dz = v - z;
  return { x, z, dx, dz, d2: dx * dx + dz * dz, lo: Math.min(x, u), hi: Math.max(x, u) };
});
const shoreBounds = [0, 1].map((i) => {
  const values = D.site.walk.map((p) => p[i]);
  return [Math.min(...values), Math.max(...values)];
});
function onWalk(x, z, r = 2.64) {
  if (
    x < shoreBounds[0][0] - r ||
    x > shoreBounds[0][1] + r ||
    z < shoreBounds[1][0] - r ||
    z > shoreBounds[1][1] + r
  )
    return false;
  for (const leg of shoreLegs) {
    if (x < leg.lo - r || x > leg.hi + r) continue;
    const a = x - leg.x,
      b = z - leg.z,
      k = clamp((a * leg.dx + b * leg.dz) / leg.d2, 0, 1);
    if ((a - leg.dx * k) ** 2 + (b - leg.dz * k) ** 2 <= r * r) return true;
  }
  return false;
}
function onJetty(x, z) {
  return (Math.abs(x - 54) <= 1.78 && z >= 328 && z <= 356) || Math.hypot(x - 54, z - 328) < 5.05;
}
function ground(x, z, lastY) {
  if (onJetty(x, z)) return WF.rim;
  if (onWalk(x, z)) return lakeLevel(z);
  if (x > 359 && x < 502 && z > 624 && z < 676) {
    const y = hillHeight(x, z);
    if (y !== undefined) return y;
  }
  if (x > 505 && x < 570 && z > -707 && z < -668) {
    const [u, v] = bridgeCoords(x, z);
    if (Math.abs(u) <= 24 && Math.abs(v) <= 8.12 && (lastY === undefined || lastY > 10))
      return BR.deck + (Math.abs(v) > 3.53 ? 0.13 : 0);
  }
  if (x > 440 && x < 497 && z > -157 && z < -107) {
    const r = Math.hypot(x - 465, z + 132);
    if (x > 479 && Math.abs(z + 132) < 6.22) return 2.41;
    if (r >= 6.5 && r <= 22.8) return 2.41 - 0.29 * clamp(Math.ceil((r - 15.7) / 1.42), 0, 5);
  }
  if (x > 315 && x < 378 && z > -297 && z < -251) {
    const r = Math.hypot(x - 346, z + 266),
      [u, v] = mapLocal(x, z, 346, -266, -Math.PI / 3);
    if (r <= 9 || (u >= 8 && u <= 13.4 && Math.abs(v) < 1.99)) return 1.45;
    if (r >= 12.7 && r <= 28 && Math.abs(Math.atan2(v, u)) <= 1.1171) {
      if (r > 24.2) return 4.57 + ((r - 24.2) * 0.15) / 3.8;
      return 1.47 + 0.155 * clamp(Math.ceil((r - 15.5) / 0.435), 0, 20);
    }
  }
  if (x > 626 && x < 662 && z > 741 && z < 767) {
    const [u, v] = yifuCoords(x, z);
    if (v >= yfSteps.landing && v <= YF.lobby && Math.abs(u) <= 16.15) return YF.level + yifuRise(v);
    if (
      v >= yfSteps.runs[0][0] &&
      v < yfSteps.landing &&
      yfSteps.centers.some((a, i) => Math.abs(a - u) <= yfSteps.widths[i] / 2)
    )
      return YF.level + yifuRise(v);
  }
  if (x > 475 && x < 519 && z > 430 && z < 488) {
    const [a,b]=axisCoords(x,z);
    if (a>=-154 && a<=-137 && Math.abs(b)<=23.9) return upperLanding(a);
  }
  if (x > 510 && x < 565 && z > 421 && z < 485) {
    const [u, v] = axisCoords(x, z);
    if (u >= -126 && u <= -93 && Math.abs(v) <= stairs.width / 2) return stairSurface(u);
  }
  const u = clamp((x - X) / step, 0, cols - 1.001),
    v = clamp((z - Z) / step, 0, rows - 1.001),
    a = Math.floor(u),
    b = Math.floor(v),
    i = a + b * cols,
    s = u - a,
    t = v - b;
  // Use the same diagonal split as the mesh, including at changes of slope.
  return (
    (s + t <= 1
      ? heights[i] * (1 - s - t) + heights[i + 1] * s + heights[i + cols] * t
      : heights[i + cols + 1] * (s + t - 1) + heights[i + 1] * (1 - t) + heights[i + cols] * (1 - s)) / 10
  );
}
// HEIGHT_SAMPLE_END
const scene = new T.Scene(),
  camera = new T.PerspectiveCamera(47, 1, 0.35, 6200);
const renderer = new T.WebGLRenderer({
  canvas: document.querySelector('#world'),
  antialias: true,
  alpha: false,
  powerPreference: 'high-performance',
});
renderer.outputColorSpace = T.SRGBColorSpace;
const hemi = new T.HemisphereLight(0xfffaff, 0xbcd0e3, 1.87),
  sun = new T.DirectionalLight(0xfff1db, 1.89);
sun.position.set(630, 920, -440);
scene.add(hemi, sun);
const nightWash = [
  [823, 19, 419, 0xffdb9a, 72, 680],
  [349, 9, -271, 0xffdeb3, 26, 152],
  [344, 6, -269, 0xb6e1ff, 14, 56],
  [507, 21, -679, 0xffdc9f, 42, 205],
].map(([x,y,z,color,range,power]) => {
  const lamp = new T.PointLight(color,0,range,2);
  lamp.position.set(x,y,z);
  scene.add(lamp);
  return {lamp,power};
});
scene.fog = new T.FogExp2(0xd1e6ed, 0.00075);
let seed = 739;
function rand() {
  seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
  return seed / 4294967296;
}
function choose(a) {
  return a[Math.floor(rand() * a.length)];
}
function mesh(g, m, parent = scene) {
  let o = new T.Mesh(g, m);
  parent.add(o);
  return o;
}
const lambert = (color, settings = {}) => new T.MeshLambertMaterial({ color, ...settings });
function createGeometry(pos, uv, index) {
  let g = new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
  if (uv) g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
  if (index) g.setIndex(index);
  g.computeVertexNormals();
  return g;
}
const air = {
  solar: { value: new V(0, 1, 0) },
  clock: { value: 0 },
  wind: { value: 0.16 },
  rain: { value: 0 },
  dusk: { value: 0 },
  dark: { value: 0 },
};
const sky = mesh(
  new T.SphereGeometry(4600, 32, 16),
  new T.ShaderMaterial({
    side: T.BackSide,
    depthWrite: false,
    uniforms: { ...air, zenith: { value: new T.Color(0x559ed6) }, horizon: { value: scene.fog.color } },
    vertexShader: `varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader: skyShader(),
  }),
);
const lake = mesh(
  new T.PlaneGeometry(9000, 9000),
  new T.ShaderMaterial({
    uniforms: {
      ...air,
      tone: { value: new T.Color(0x4298a7) },
      fogCol: { value: scene.fog.color },
      fogD: { value: scene.fog.density },
    },
    vertexShader: `varying vec3 p;void main(){p=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
    fragmentShader: `varying vec3 p;uniform vec3 tone,fogCol,solar;uniform float fogD,clock,wind,rain,dusk;
#ifdef LOTUS_BED
uniform float lotusQuarter,dark;
#endif
float hash(vec2 p){return fract(sin(dot(mod(p,256.),vec2(113.1,47.7)))*4178.9);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
void main(){vec3 d=cameraPosition-p;float r=length(d);vec2 drift=vec2(-clock*(.13+.96*wind),clock*.11);float a=ns((p.xz+drift)*vec2(.63,.13+wind*.17));float b=ns((p.xz-drift)*vec2(.16,.032));
    float ripple=sin(p.z*5.+p.x*.64+8.*a+clock*(.7+wind*2.));a+=ripple*(.038+.095*wind);
    if(rain>.5){vec2 grid=p.xz*1.38;float k=fract(clock*1.87+hash(floor(grid)));a+=.53*(1.-k)*(1.-smoothstep(.012,.051,abs(length(fract(grid)-.5)-k*.43)));}float f=pow(1.-max(0.,d.y/r),3.);vec3 col=tone*(.86+.17*a+.18*b)+fogCol*pow(max(0.,a),12.)*.26;
    col+=vec3(1.,.47,.18)*dusk*pow(max(0.,dot(normalize(d.xz),normalize(-solar.xz))),24.)*(.09+.37*a)*(1.-rain*.8);
#ifdef LOTUS_BED
    // Let the near leaves take over smoothly at eye level. Keep patches anchored to world positions.
    if (r>38. && lotusQuarter<2.5) {
        float cover=lotusQuarter<.5?.29:lotusQuarter<1.5?.96:.53;
        float bed=ns(p.xz*.094)+.13*ns(p.xz*.32);
        vec2 cell=p.xz*.83+vec2(ns(p.xz*.49),ns(p.zx*.53));
        float leaf=hash(floor(cell));
        float mask=smoothstep(.04,.36,bed)*smoothstep(38.,108.,r)*cover;
        vec3 green=mix(vec3(.039,.176,.052),vec3(.156,.36,.078),.51*leaf+.49*bed);
        if(lotusQuarter>1.5)green*=vec3(1.52,.78,.42);
        green*=1.-.84*dark-.28*dusk-.19*rain;
        col=mix(col,green,mask*(1.-.18*smoothstep(.37,.59,length(fract(cell)-.5))));
        f*=1.-.77*mask;
    }
#endif
    gl_FragColor=vec4(mix(mix(col,fogCol,.55*f),fogCol,1.-exp(-r*r*fogD*fogD)),1.);
#include <colorspace_fragment>
}`,
  }),
);
lake.rotation.x = -PI / 2;
const tex = new T.TextureLoader().load(MEDIA.ground, () => {
  window.groundLoaded = true;
  requestDraw();
});
tex.colorSpace = T.SRGBColorSpace;
tex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
const landMat = lambert(0xffffff, { map: tex });
// Fine surface variation for the walking camera, fading before it aliases in aerial views.
const pavingMap = entrancePaving(),
  seasonValue = { value: 1 };
landMat.onBeforeCompile = (shader) => {
  shader.uniforms.quarter = seasonValue;
  shader.uniforms.rain = air.rain;
  shader.uniforms.pavingMap = { value: pavingMap };
  shader.fragmentShader =
    'uniform float quarter,rain;uniform sampler2D pavingMap;\n' +
    pitchShader() +
    '\n' +
    shader.fragmentShader;
  shader.fragmentShader = shader.fragmentShader.replace(
    '#include <map_fragment>',
    `#include <map_fragment>
 vec2 metres=vMapUv*vec2(1920.,2480.);
 vec2 delta=vec2(metres.x- ${AX.x - X},${Z + H - AX.z}-metres.y);
 vec2 localP=mat2(${axisCos},${-axisSin},${axisSin},${axisCos})*delta;
 vec2 tiled=metres;
 if(abs(localP.y)<64. && localP.x > -266. && localP.x<194.){
   vec4 finer=texture2D(pavingMap,vec2((localP.x+266.)/460.,.5-localP.y/128.));
   diffuseColor.rgb=mix(diffuseColor.rgb,diffuse*finer.rgb,finer.a);
   tiled=localP;
 }
 diffuseColor.rgb=pitches(diffuseColor.rgb,metres);
 vec3 raw=diffuseColor.rgb;
 float grass=smoothstep(.008,.068,raw.g-max(raw.r,raw.b));
 float mottling=sin(metres.x*.173+sin(metres.y*.15)*3.)*sin(metres.y*.22)*.5+.5;
 if(quarter<.5)diffuseColor.rgb=mix(raw,raw*vec3(1.48,1.22,1.14),grass);
 if(quarter>1.5&&quarter<2.5)diffuseColor.rgb=mix(raw,raw.g*vec3(1.45,1.045,.31+mottling*.17),grass*.88);
 if(quarter>2.5){
   float lum=dot(raw,vec3(.26,.55,.19));
   float asphalt=1.-smoothstep(.17,.28,lum);
   float snow=max(grass*.98,mix(.86,.24+.16*mottling,asphalt));
   vec3 cover=vec3(.855,.904,.984)*(.63+.39*smoothstep(.03,.38,lum)+.032*mottling);
   diffuseColor.rgb=mix(raw,cover,snow);
 }
 if(rain>.5){
  float wet=1.-grass;float gleam=pow(1.-abs(normalize(vViewPosition).y),3.);
  float puddles=smoothstep(.25,.74,mottling+sin(metres.x*2.64+metres.y)*.12);
  diffuseColor.rgb*=.74-.23*wet;
  diffuseColor.rgb+=vec3(.16,.21,.29)*wet*(gleam*.71+puddles*.59);
 }
 float nearby=1.-smoothstep(.016,.24,length(fwidth(metres)));
 vec2 joint=tiled*vec2(1.35,1.35);vec2 grid=fract(joint);float grit=fract(sin(dot(mod(floor(metres*29.),128.),vec2(37.1,93.2)))*837.1);
 float pavement=smoothstep(.50,.73,diffuseColor.r)*step(diffuseColor.b,diffuseColor.r);
 float tileNoise=fract(sin(dot(mod(floor(joint),128.),vec2(39.1,93.2)))*8421.3);
 vec2 gap=min(grid,1.-grid);
 float joints=1.-smoothstep(.0,.026+min(.04,fwidth(joint.x)*.5),min(gap.x,gap.y));
 diffuseColor.rgb*=1.+nearby*((grit-.5)*.09-pavement*(joints*.26-(tileNoise-.5)*.113));`,
  );
};
{
  const pos = [],
    uv = [],
    index = [];
  for (let j = 0; j < rows; j++)
    for (let i = 0; i < cols; i++) {
      const a = j * cols + i;
      pos.push(X + i * step, heights[a] / 10, Z + j * step);
      uv.push(i / (cols - 1), 1 - j / (rows - 1));
      if (i < cols - 1 && j < rows - 1) index.push(a, a + cols, a + 1, a + 1, a + cols, a + cols + 1);
    }
  mesh(createGeometry(pos, uv, index), landMat);
}
// One instanced draw per repetitive shape. Rotations here follow the map's x,z axes.
const boxG = new T.BoxGeometry(),
  cylG = new T.CylinderGeometry(1, 1, 1, 12),
  ballG = new T.IcosahedronGeometry(1, 0),
  pineG = new T.ConeGeometry(1, 1, 8),
  plain = lambert(0xffffff),
  warm = new T.MeshBasicMaterial({ color: 0xfff2c2 }),
  glass = lambert(0xffffff, { emissive: 0x0a2535, emissiveIntensity: 0.32 });
const batches = new Map(),
  leaves = [],
  dummy = new T.Object3D();
function instance(g, m, c, x, y, z, w, h, d, angle = 0, tilt = 0, roll = 0) {
  const k = g.id + '|' + m.id;
  if (!batches.has(k)) batches.set(k, { g, m, items: [] });
  let a = batches.get(k).items;
  dummy.position.set(x, y, z);
  dummy.rotation.set(tilt, -angle, roll, 'YXZ');
  dummy.scale.set(w, h, d);
  dummy.updateMatrix();
  a.push([dummy.matrix.clone(), c]);
  return [k, a.length - 1];
}
const box = (c, x, y, z, w, h, d, a = 0, m = plain, tilt = 0, roll = 0) =>
  instance(boxG, m, c, x, y, z, w, h, d, a, tilt, roll);
const cylinder = (c, x, y, z, r, h, d = r, m = plain) => instance(cylG, m, c, x, y, z, r, h, d);
function local(x, z, a) {
  let s = Math.sin(a),
    c = Math.cos(a);
  return (u, v) => [x + c * u - s * v, z + s * u + c * v];
}
function blockAt(x, z, a, base) {
  let f = local(x, z, a);
  return (color, u, y, v, w, h, d, m = plain, tilt = 0, roll = 0) => {
    let [px, pz] = f(u, v);
    box(color, px, y + base, pz, w, h, d, a, m, tilt, roll);
  };
}
// A facade tile spans four bays and two storeys, with a second map for individual lit rooms.
const styles = {
  ivory: ['#ebebe4', '#466577', '#536577'],
  ink: ['#e4e4db', '#39566b', '#424954'],
  blue: ['#f3efe2', '#37516a', '#316aab'],
  tan: ['#e4c9a6', '#536875', '#8e7969'],
  dorm: ['#ebdfc9', '#425f70', '#626e7b'],
  dormBlue: ['#ebe1ce', '#425e76', '#386da5'],
  brick: ['#bd856a', '#4d626b', '#8c5849'],
  pink: ['#dfbba6', '#475c69', '#9a6258'],
  old: ['#ded4bd', '#4a656f', '#786961'],
  redroof: ['#f0d4ba', '#52697c', '#af614a'],
  hall: ['#dededa', '#495f72', '#bbc3c6'],
  library: ['#f1eee7', '#547285', '#c0c1bd'],
  city: ['#d3ccbf', '#768990', '#afa99d'],
};
const facadeMats = [],
  targets = [],
  ridges = {},
  buckets = {},
  topByPlace = {};
function canvasTex(cv) {
  let map = new T.CanvasTexture(cv);
  map.wrapS = map.wrapT = T.RepeatWrapping;
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 4;
  return map;
}
function facade(style) {
  const [wall, windowColor] = styles[style],
    dorm = style.startsWith('dorm') || style === 'brick',
    office = ['library', 'ink', 'hall'].includes(style);
  let cv = document.createElement('canvas');
  cv.width = 512;
  cv.height = 256;
  let lum = cv.cloneNode(),
    c = cv.getContext('2d'),
    l = lum.getContext('2d');
  const rect = (x, y, w, h, col) => {
    c.fillStyle = col;
    c.fillRect(x, y, w, h);
  };
  rect(0, 0, 512, 256, wall);
  for (let f = 0; f < 2; f++)
    for (let j = 0; j < 4; j++) {
      let x = 128 * j,
        y = f * 128,
        w = office ? 111 : dorm ? 89 : 83,
        x0 = x + (128 - w) / 2,
        h = office ? 94 : 72;
      rect(x, y, 128, 5, '#ffffff90');
      rect(x, y + 5, 128, 6, '#4c3f352f');
      rect(x0 - 3, y + 14, w + 6, h + 6, '#303d46');
      rect(x0, y + 18, w, h, windowColor);
      rect(x0 + 2, y + 20, w - 4, h * 0.44, choose(['#a2c7d23f', '#9fcfe55d', '#d6e8fa22']));
      if (rand() > 0.68) rect(x0, y + 18, w * 0.32, h, '#dfedec5f');
      if (rand() > 0.49) {
        l.fillStyle = choose(['#ffbc62', '#ffecae', '#ffa65d']);
        l.fillRect(x0 + 1, y + 18, w - 2, h);
      }
      for (let k = 1; k < 3; k++) {
        rect(x0 + (w * k) / 3 - 1.5, y + 17, 3, h, '#c8ced0');
        l.clearRect(x0 + (w * k) / 3 - 2, y + 16, 4, h + 3);
      }
      rect(x0, y + 37, w, 3, '#b5bcbd');
      rect(x0 - 5, y + 19 + h, w + 10, 5, '#fffefa');
      rect(x0 - 6, y + 24 + h, w + 12, 5, '#382e222f');
      if (dorm) {
        rect(x + 6, y + 79, 116, 6, '#57585a');
        rect(x + 5, y + 85, 118, 18, '#838988');
        for (let t = 0; t < 12; t++) rect(x + 6 + t * 10, y + 84, 3, 19, '#ece5d2');
        rect(x + 3, y + 103, 122, 10, wall);
        rect(x + 3, y + 113, 122, 9, '#55423360');
        rect(x + 3, y + 41, 21, 16, '#cacbc2');
        rect(x + 5, y + 44, 16, 10, '#969897');
      }
    }
  let m = lambert(0xffffff, {
    map: canvasTex(cv),
    emissive: 0xffffff,
    emissiveMap: canvasTex(lum),
    emissiveIntensity: 0,
  });
  facadeMats.push(m);
  return m;
}
function bucket(key, mat) {
  return (buckets[key] ??= { pos: [], uv: [], ids: [], mat: mat || facade(key) });
}
function face(b, id, p, u) {
  b.pos.push(...p.flat());
  b.uv.push(...u);
  for (let n = 0; n < p.length / 3; n++) b.ids.push(id);
}
function edgeBox(a, b, y, w, h, c) {
  const dx = b[0] - a[0],
    dz = b[1] - a[1];
  box(c, a[0] + dx / 2, y, a[1] + dz / 2, Math.hypot(dx, dz) + 0.06, h, w, Math.atan2(dz, dx));
}
function inside(x, z, p) {
  let c = false;
  for (let i = 0, j = p.length - 1; i < p.length; j = i++) {
    let [a, b] = p[i],
      [d, e] = p[j];
    if (b > z != e > z && x < ((d - a) * (z - b)) / (e - b) + a) c = !c;
  }
  return c;
}
const footprints = [];
for (const [id, handle, n, style, p] of D.buildings) {
  let floorH = style === 'hall' ? 5 : style === 'library' ? 4 : style.startsWith('dorm') ? 3.25 : 3.6;
  const xs = p.map((q) => q[0]),
    zs = p.map((q) => q[1]),
    x = (Math.min(...xs) + Math.max(...xs)) / 2,
    z = (Math.min(...zs) + Math.max(...zs)) / 2;
  const base = ground(x, z),
    bottom = Math.min(base, ...p.map((q) => ground(...q))) - 1.5,
    top = base + n * floorH + 0.7;
  footprints.push([Math.min(...xs), Math.min(...zs), Math.max(...xs), Math.max(...zs), p, id, top]);
  topByPlace[id] = Math.max(topByPlace[id] || 0, top);
  if (style === 'northMain' || handle === 'mainHall' || id === 'lab' || id === 'workshop' || style === 'slate' || style === 'azure')
    continue;
  const [wall, , roof] = styles[style];
  let walls = bucket(style),
    cap = bucket('top' + style, lambert(roof)),
    long = 0,
    rot = 0;
  for (let j = 0; j < p.length; j++) {
    const a = p[j],
      b = p[(j + 1) % p.length],
      dx = b[0] - a[0],
      dz = b[1] - a[1],
      len = Math.hypot(dx, dz),
      u = Math.max(1, Math.round(len / (style === 'library' ? 3.1 : 3.72))) / 4,
      v = (top - bottom) / (floorH * 2);
    const A = [a[0], bottom, a[1]],
      B = [a[0], top, a[1]],
      C = [b[0], top, b[1]],
      E = [b[0], bottom, b[1]];
    face(walls, id, [A, B, C, A, C, E], [0, -v, 0, 0, u, 0, 0, -v, u, 0, u, -v]);
    if (len > long) {
      long = len;
      rot = Math.atan2(dz, dx);
    }
    if (style !== 'city') {
      edgeBox(a, b, top + 0.28, 0.57, 0.87, '#f0ede3');
      edgeBox(a, b, base + 0.36, 0.33, 0.7, '#a6a298');
      if (len > 10 && style !== 'redroof') {
        box(wall, a[0], (top + bottom) / 2, a[1], 0.85, top - bottom, 0.85, rot);
        if (['blue', 'ivory', 'ink', 'library'].includes(style))
          for (let i = 1; i < len / 12; i++)
            box(
              wall,
              a[0] + (dx * i) / Math.ceil(len / 12),
              (top + bottom) / 2,
              a[1] + (dz * i) / Math.ceil(len / 12),
              0.68,
              top - bottom,
              0.65,
              Math.atan2(dz, dx),
            );
      }
    }
  }
  for (let tri of T.ShapeUtils.triangulateShape(
    p.map((q) => new T.Vector2(...q)),
    [],
  ))
    face(
      cap,
      id,
      tri.reverse().map((i) => [p[i][0], top, p[i][1]]),
      [0, 0, 1, 0, 0, 1],
    );
  let F = blockAt(x, z, rot, top),
    toLocal = local(0, 0, -rot),
    pts = p.map((q) => toLocal(q[0] - x, q[1] - z)),
    w = Math.max(...pts.map((q) => q[0])) - Math.min(...pts.map((q) => q[0])),
    d = Math.max(...pts.map((q) => q[1])) - Math.min(...pts.map((q) => q[1]));
  const footprintArea = Math.abs(T.ShapeUtils.area(p.map((q) => new T.Vector2(...q))));
  if (
    long >= 15 &&
    footprintArea > w * d * 0.94 &&
    p.length <= 8 &&
    ['redroof', 'blue', 'dormBlue', 'brick'].includes(style) &&
    d < w * 0.9
  ) {
    for (let s of [-1, 1]) F(roof, 0, 1.24, (s * d) / 4, w + 0.8, 0.45, d * 0.51 + 0.5, plain, s * 0.16);
    F(roof, 0, 1.25 + d * 0.04, 0, w + 0.8, 0.39, 0.91);
    for (let t = -w / 2 + 3; t < w / 2; t += 4)
      for (let s of [-1, 1]) F('#6991ae', t, 1.5, (s * d) / 4, 0.071, 0.07, d * 0.506, plain, s * 0.16);
  } else if (w > 13 && d > 9 && inside(x, z, p) && style !== 'city') {
    F('#c7c5b9', 0, 0.95, 0, Math.min(w * 0.34, 11), 1.9, Math.min(d * 0.38, 6));
    F('#f2f0e6', 0, 2, 0, Math.min(w * 0.34, 11) + 0.6, 0.25, Math.min(d * 0.38, 6) + 0.6);
    if (w > 27)
      for (let k = -1; k <= 1; k++)
        if (inside(...local(x, z, rot)(w * 0.28, k * 2.35), p))
          F('#dedfd6', w * 0.28, 0.7, k * 2.35, 2, 1.35, 1.75);
  }
}
buildYifu();
buildPrecincts();
buildHill();
for (const b of Object.values(buckets)) {
  const o = mesh(createGeometry(b.pos, b.uv), b.mat);
  o.userData.ids = b.ids;
  targets.push(o);
}
const glowLayer = new T.Group();
scene.add(glowLayer);
glowLayer.visible = false;
// Library east elevation.
{
  const base = 18,
    F = blockAt(362, 476, -0.122, base),
    ivory = '#f4f2ea';
  F('#e3e1d8', -3, 23, 0, 43, 47, 44);
  F('#c0c9ca', -0.25, 46.7, 0, 48, 0.7, 44);
  for (let s of [-1, 1]) {
    F(ivory, 0, 47.9, s * 21.8, 50, 2.4, 0.55);
    F(ivory, 24.6 * s, 47.9, 0, 0.55, 2.4, 44);
    for (let j = 0; j < 13; j++) {
      F('#405968', -24.6, 22, (j - 6) * 3.08, 0.24, 40, 2.37, glass);
      F('#567383', -21 + j * 3.2, 22, s * 22.05, 2.58, 40, 0.4, glass);
    }
    for (let i = 1; i <= 10; i++) {
      F(ivory, -24.9, i * 4.15, 0, 0.72, 0.64, 44);
      F(ivory, -2, i * 4.15, s * 22.22, 46, 0.64, 0.6);
    }
  }
  F(ivory, 21.6, 24.35, 16.85, 7.8, 49.7, 10.6);
  F(ivory, 21.6, 44.1, -5.4, 7.8, 10.2, 34.2);
  F(ivory, 21, 20, -21.6, 3.9, 40, 1);
  F('#354e5c', 19, 20, -5, 1, 38.8, 32, glass);
  for (let j = 0; j < 21; j++) {
    let v = -20.68 + j * 1.56;
    F('#6c4740', 19.93, 21.55, v, 0.5, 33, 0.24);
    F('#7896a0', 19.55, 21.5, v + 0.77, 0.18, 32.9, 1.15, glass);
  }
  for (let i = 0; i < 9; i++) {
    F(ivory, 20.15, 4.55 + i * 4.08, -5.1, 1.03, 0.52, 32.2);
    F('#334752', 19.83, 5.25 + i * 4.08, -5.1, 0.4, 0.62, 32);
  }
  for (let i = 0; i <= 5; i++) F(ivory, 20.5, 2.65, -20 + i * 6, 1, 5.3, 0.9);
  for (let i = 0; i < 10; i++)
    F('#cfcdc3', 25.7 - i * 0.57, i * 0.133 + 0.05, -4, 0.61, i * 0.265 + 0.1, 28);
  for (let i = 0; i < 3; i++) {
    F('#dbdcd6', -12 + 12 * i, 48, -12, 8, 3, 7);
    F(ivory, -12 + 12 * i, 49.6, -12, 8.4, 0.23, 7.4);
  }
  for (let i = 0; i < 8; i++) F('#a1adb0', -15 + i * 4, 47.22, 5, 0.22, 0.38, 18);
  // Faint ceramic joints and a narrow shadow at the edge of the stone frame.
  let tile = document.createElement('canvas');
  tile.width = tile.height = 128;
  let c = tile.getContext('2d');
  c.fillStyle = '#f7f6f2';
  c.fillRect(0, 0, 128, 128);
  c.strokeStyle = '#c6c9c7';
  c.lineWidth = 1.45;
  for (let i = 0; i < 128; i += 32) {
    c.beginPath();
    c.moveTo(i, 0);
    c.lineTo(i, 128);
    c.moveTo(0, i);
    c.lineTo(128, i);
    c.stroke();
  }
  function slab(u, y, v, w, h) {
    let map = canvasTex(tile);
    map.repeat.set(w / 3.3, h / 3.3);
    let o = mesh(new T.PlaneGeometry(w, h), lambert(0xffffff, { map }));
    o.rotation.y = PI / 2 + 0.122;
    let [x, z] = local(362, 476, -0.122)(u, v);
    o.position.set(x, base + y, z);
  }
  slab(25.53, 24.35, 16.85, 10.6, 49.7);
  slab(25.53, 44.1, -5.4, 34.2, 10.2);
  const entries = new T.InstancedMesh(boxG, new T.MeshBasicMaterial(), 160);
  let count = 0;
  for (let i = 0; i < 8; i++)
    for (let j = 0; j < 20; j++)
      if ((i * 13 + j * 17) % 23 < 12) {
        let f = local(362, 476, -0.122),
          [x, z] = f(19.69, -19.91 + j * 1.56);
        dummy.position.set(x, base + 6.81 + i * 4.08, z);
        dummy.rotation.set(0, 0.122, 0);
        dummy.scale.set(0.04, 2.51, 1.21);
        dummy.updateMatrix();
        entries.setMatrixAt(count, dummy.matrix);
        entries.setColorAt(count++, new T.Color((i + j) % 3 ? '#efba76' : '#ffdf98'));
      }
  entries.count = count;
  glowLayer.add(entries);
  for (let i = 0; i < 4; i++) {
    let g = blockAt(387.6 + i * 0.5, 420 + i * 5.97, -0.12, 18);
    g(ivory, 0, 13.2, 0, 4.6, 20, 4.3, plain, 0, 0.025);
  }
}
// Sports precinct, seating tiers, hoops and campus furniture.
for (let [x, z, r, b, ang] of D.tracks) {
  const base = ground(x, z),
    a = ang * DEG,
    F = blockAt(x, z, a, base),
    s = z < 0 ? 1 : -1,
    L = Math.min(76, b * 1.1);
  if (z > -800) {
    F('#ced2c9', s * (r + 10), 1, 0, 13, 4, L + 3);
    for (let j = 0; j < 10; j++)
      for (let k = 0; k < 7; k++)
        F(
          z < 0
            ? ['#4085bc', '#4295d2', '#94c4dc'][k % 3]
            : ['#2086bf', '#f0cc66', '#df755f', '#53a7cc', '#ec6853', '#eec764', '#2689c5'][k],
          s * (r + 4.3 + j * 1.15),
          2.5 + j * 0.54,
          ((k - 3) * L) / 7,
          1.15,
          1.5,
          L / 7 - 0.64,
        );
    for (let k = -3; k <= 3; k++) F('#f2eee3', s * (r + 15), 6, (k * L) / 7, 0.63, 12, 0.65);
    F('#e5e6db', s * (r + 9.8), 12, 0, 14, 0.73, L * 0.92, plain, 0, -s * 0.08);
  }
}
buildSports();
for (let [x, z] of D.lamps) {
  let y = ground(x, z);
  cylinder('#596b71', x, y + 2.5, z, 0.092, 5);
  cylinder('#4e6167', x, y + 0.25, z, 0.23, 0.55);
  cylinder('#fff3d9', x, y + 5, z, 0.45, 0.36, 0.45, warm);
  cylinder('#5f7172', x, y + 5.24, z, 0.5, 0.13);
}
buildEntranceAxis();
buildParkingDetails();
// One glow sprite per street light plus terrain-following pools of light, in two draw calls.
{
  const cv = document.createElement('canvas');
  cv.width = cv.height = 96;
  const c = cv.getContext('2d'),
    g = c.createRadialGradient(48, 48, 0, 48, 48, 48);
  g.addColorStop(0, '#ffefcb');
  g.addColorStop(0.21, '#ffc87299');
  g.addColorStop(0.63, '#f9b05538');
  g.addColorStop(1, '#f4b35200');
  c.fillStyle = g;
  c.fillRect(0, 0, 96, 96);
  const glow = canvasTex(cv),
    pos = [],
    uv = [],
    idx = [],
    lamppos = [];
  for (let [x, z] of D.lamps) {
    let j = pos.length / 3;
    lamppos.push(x, ground(x, z) + 5.1, z);
    for (let a = 0; a < 5; a++)
      for (let b = 0; b < 5; b++) {
        let px = x + (a - 2) * 5,
          pz = z + (b - 2) * 5,
          k = j + a * 5 + b;
        pos.push(px, ground(px, pz) + 0.29, pz);
        uv.push(a / 4, b / 4);
        if (a < 4 && b < 4) idx.push(k, k + 1, k + 5, k + 1, k + 6, k + 5);
      }
  }
  const base = { map: glow, transparent: true, depthWrite: false, blending: T.AdditiveBlending };
  mesh(createGeometry(pos, uv, idx), new T.MeshBasicMaterial({ ...base, opacity: 0.53 }), glowLayer);
  const dots = new T.BufferGeometry();
  dots.setAttribute('position', new T.Float32BufferAttribute(lamppos, 3));
  glowLayer.add(new T.Points(dots, new T.PointsMaterial({ ...base, size: 12, opacity: 0.85 })));
}
// Tree palettes are per instance, so changing season does not reconstruct the geometry.
const palettes = [
  ['#accd50', '#d1de84', '#72b756', '#f2a9b4', '#9acf61', '#ffded8'],
  ['#267146', '#679536', '#3f813a', '#6fa541', '#226a48', '#549235'],
  ['#d8892c', '#f3b835', '#97a438', '#ba4224', '#829340', '#e35c2a'],
  ['#536871', '#98a8ab', '#738484', '#adb7bc', '#6e827f', '#93a2a7'],
];
const forest = buildForest();
const campusCast = buildCampusCast();
// A soft skyline beyond the survey boundary.
for (let i = 0; i < 112; i++) {
  const a = i * PI * 0.018,
    r = 2440 + rand() * 470;
  let x = 340 + Math.cos(a) * r,
    z = -150 + Math.sin(a) * r;
  instance(
    ballG,
    plain,
    choose(['#729b8d', '#7b9d88', '#6b9586']),
    x,
    -70,
    z,
    380 + rand() * 460,
    150 + rand() * 165,
    390 + rand() * 430,
    a,
  );
}
for (const group of batches.values()) {
  const m = new T.InstancedMesh(group.g, group.m, group.items.length);
  let col = new T.Color();
  group.items.forEach(([matrix, color], i) => {
    m.setMatrixAt(i, matrix);
    m.setColorAt(i, col.set(color));
  });
  scene.add(m);
  group.mesh = m;
  delete group.items;
}
const weather = createWeather();
function season(n) {
  seasonValue.value = n;
  forest.tint(n);
  weather.flakes.visible = n === 3;
  const c = new T.Color();
  for (const [key, index, tone] of leaves) {
    if (tone < 0) {
      batches
        .get(key)
        .mesh.setColorAt(
          index,
          c.set(n === 3 ? (tone === -2 ? '#b0c5ca' : '#708d90') : tone === -2 ? '#428459' : '#377755'),
        );
      continue;
    }
    const m = batches.get(key).mesh;
    m.setColorAt(index, c.set(palettes[n][tone]));
  }
  for (const { mesh } of batches.values()) mesh.instanceColor.needsUpdate = true;
  lighting();
}
// Yueyang, UTC+8. Each seasonal scene has a representative solar declination.
const latitude = 29.37 * DEG, solarNoon = 720 + 4 * (120 - 113.1);
function declination() {
  return [9.4, 22.4, -9.6, -21.3][seasonValue.value] * DEG;
}
function eveningMinutes() {
  const d = declination();
  return Math.round(solarNoon + (4 / DEG) * Math.acos((0.072 - Math.sin(latitude)*Math.sin(d)) / (Math.cos(latitude)*Math.cos(d))));
}
function lighting() {
  const q = seasonValue.value, winter = q === 3, d = declination(),
    a = (weather.minutes - solarNoon) * DEG / 4,
    k = Math.cos(d) * Math.cos(a), l = Math.sin(d),
    dir = air.solar.value.set(-Math.cos(d)*Math.sin(a), k*Math.cos(latitude)+l*Math.sin(latitude), k*Math.sin(latitude)-l*Math.cos(latitude)),
    smooth = T.MathUtils.smoothstep,
    dark = 1 - smooth(dir.y, -0.18, 0.045),
    amber = (1 - smooth(dir.y, 0.09, 0.34)) * smooth(dir.y,-0.16,0.015),
    lamps = Math.max(dark, amber * 0.52),
    blend = (c, day, gold, blue) => c.set(day).lerp(new T.Color(gold), amber).lerp(new T.Color(blue), dark);
  air.dark.value = dark;
  air.dusk.value = amber;
  weather.dusk = amber > 0.35;
  weather.light.value = 1 - 0.21*dark;
  glowLayer.visible = lamps > 0.07;
  for (const {lamp,power} of nightWash) lamp.intensity = power*lamps;
  lotusSeason(q, false);
  buildWaterfront.tone.value.lerp(new T.Color('#986f66'), amber).lerp(new T.Color('#153941'), dark);
  sun.position.copy(dir).multiplyScalar(1150);
  blend(hemi.color, 0xfffaff, 0xffd4c7, 0x91adfb);
  blend(hemi.groundColor, 0xbcd0e3, 0xada3d0, 0x8386af);
  hemi.intensity = 0.56 + (1-dark) * (0.57 + (winter ? 0.96 : 0.74)*smooth(dir.y,0.08,0.52));
  sun.intensity = smooth(dir.y,-0.02,0.12) * (winter ? 1.28 : 1.91);
  blend(sun.color, [0xfff7e6, 0xfff1db, 0xffe1b8, 0xe8efff][q], 0xffa958, 0x80b6ff);
  blend(scene.fog.color, [0xdceee8, 0xd1e6ed, 0xefe2cc, 0xe1e9f4][q], 0xffbe87, winter ? 0x2e405b : 0x172948);
  blend(sky.material.uniforms.zenith.value, [0x70b5dd, 0x559ed6, 0x78adce, 0xa7bed9][q], 0x585889, 0x020819);
  blend(lake.material.uniforms.tone.value, [0x53a5a2, 0x368c99, 0x508b91, 0x5d7e91][q], 0x986f73, 0x103755);
  for (const m of facadeMats) m.emissiveIntensity = 1.2 * lamps;
  blend(warm.color, 0xfff2c2, 0xffc468, 0xffcb5c);
  blend(glass.emissive, 0x0a2535, 0x25374b, 0x41607f);
  applyWeather();
}
function renderScene() {
  sky.position.copy(camera.position);
  campusMotion.update(air.clock.value);
  campusCast.update(air.clock.value);
  let fog = clamp(0.57 / (camera.position.y + 725), 0.000135, 0.00074);
  scene.fog.density = lake.material.uniforms.fogD.value =
    fog * weather.fog * (seasonValue.value === 3 ? 1.53 : 1);
  forest.update();
  renderer.render(scene, camera);
}
// Thin tessellated paths follow the terrain at every bend. A second wider stroke outlines the route.
function ribbon(path, width, color, offset = 0.6, parent = scene) {
  const pos = [],
    idx = [];
  let points = [];
  for (let i = 1; i < path.length; i++) {
    let [x, z] = path[i - 1],
      [a, b] = path[i],
      atLab = Math.abs(x - YF.x) < 18 && z > 730 && z < 769,
      onStairs =
        atLab ||
        (x > 356 && x < 505 && z > 620 && z < 680) ||
        (Math.abs(axisCoords(x, z)[0] + 107) < 23 && Math.abs(axisCoords(x, z)[1]) < 21),
      n = Math.ceil(Math.hypot(x - a, z - b) / (onStairs ? 0.125 : 1.8));
    for (let j = 0; j < n; j++) points.push([x + ((a - x) * j) / n, z + ((b - z) * j) / n]);
  }
  points.push(path.at(-1));
  points.forEach(([x, z], i) => {
    let [a, b] = points[Math.max(0, i - 1)],
      [c, d] = points[Math.min(points.length - 1, i + 1)],
      angle = Math.atan2(d - b, c - a);
    for (const s of [-1, 1]) {
      const [u, v] = axisCoords(x, z),
        span =
          parent === routeLayer && Math.abs(x - YF.x) < 18 && z > 731 && z < 769
            ? Math.min(width, 2.6)
            : parent === routeLayer && u > -97 && u < 174 && Math.abs(v) < 22
              ? Math.min(width, 4.1)
              : width;
      let px = x + s * span * 0.5 * Math.sin(angle),
        pz = z - s * span * 0.5 * Math.cos(angle);
      const lower = Math.abs(Math.sin(angle - BR.angle)) > 0.8;
      pos.push(px, Math.max(ground(px, pz, lower ? BR.road : undefined), 0) + offset, pz);
    }
    if (i > 0) {
      let j = i * 2;
      idx.push(j - 2, j - 1, j, j - 1, j + 1, j);
    }
  });
  return mesh(
    createGeometry(pos, null, idx),
    new T.MeshBasicMaterial({ color, side: T.DoubleSide, polygonOffset: true, polygonOffsetFactor: -1 }),
    parent,
  );
}
const routeLayer = new T.Group();
scene.add(routeLayer);
