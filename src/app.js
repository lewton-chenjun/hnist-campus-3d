const $ = (s) => document.querySelector(s),
  $$ = (s) => Array.from(document.querySelectorAll(s));
const icons = {
  focus: 'M3 8V4h4m10 0h4v4m0 8v4h-4M7 20H3v-4M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
  cloud: 'M6 19a4.5 4.5 0 0 1-.6-9A7 7 0 0 1 19 9.5a4.8 4.8 0 0 1-1 9.5Z',
  rain: 'M5 15a4 4 0 0 1 0-8 7 7 0 0 1 13.5 0 4 4 0 0 1 0 8M9 13l-3 7m7-5-2 6m6-7-2 5',
  wind: 'M3 8h10a3 3 0 1 0-3-3M2 12h17a2.5 2.5 0 1 0-2.5-2.5M4 16h10a2.5 2.5 0 1 1-2.5 2.5',
  mist: 'M3 6h12m4 0h2M2 10h5m4 0h10M5 14h13M2 18h12m4 0h3',
  dusk: 'M3 16h18M6 20h12M7 16a5 5 0 0 1 10 0M12 3v4M3 8l2 2m16-2-2 2',
  pause: 'M8 5v14m8-14v14',
  grid: 'M3 3h18v18H3ZM9 3v18M15 3v18M3 9h18M3 15h18',
  link: 'M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-2 2M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l2-2',
  search: 'M20.5 20.5l-5-5 M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0',
  sun: 'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0 M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4L19 5',
  moon: 'M20.5 14a9 9 0 0 1-10.6-11A9.5 9.5 0 1 0 20.5 14Z',
  leaf: 'M20 3C15 7 5 2 5 13a7 7 0 0 0 7 7c10 0 9-12 8-17ZM3 21l12-11',
  layers: 'M2 7l10-5 10 5-10 5ZM2 12l10 5 10-5M2 17l10 5 10-5',
  camera: 'M3 7h4l2-3h6l2 3h4a1 1 0 0 1 1 1v11H2V8a1 1 0 0 1 1-1ZM16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
  expand: 'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',
  help: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9a3 3 0 1 1 4.5 2.6Q12 12.3 12 14m0 3v.1',
  up: 'M6 15l6-6 6 6',
  down: 'M6 9l6 6 6-6',
  plus: 'M4 12h16M12 4v16',
  minus: 'M4 12h16',
  home: 'M2 11L12 3l10 8M5 9v12h5v-7h4v7h5V9',
  orbit: 'M2 9l10-6 10 6-10 6ZM3 14v3l9 5 9-5v-3M12 15v6',
  walk: 'M15 4a2 2 0 1 1-4 0 2 2 0 1 1 4 0M5 13l2-4 5-2 4 4 4 1M12 8l-2 7 5 3 1 4M10 15l-2 4-4 3',
  fly: 'M3 11L22 2l-8 20-3-8Zm8 3L22 2',
  play: 'M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 1 1 19 0ZM10 8l6 4-6 4Z',
  route:
    'M7 18a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0Zm15-12a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0ZM7 18h9a3 3 0 0 0 0-6H8a3 3 0 0 1 0-6h9',
  close: 'M6 6l12 12M18 6L6 18',
  check: 'M4 13l5 5L20 6',
  back: 'M20 12H4M11 5l-7 7 7 7',
  swap: 'M7 20V4L3 8m14-4v16l4-4',
  教学: 'M2 9L12 3l10 6-10 5ZM6 12v5q6 4 12 0v-5M22 9v7',
  运动: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM5 5l14 14M5 19L19 5M2 12Q12 12 12 2M12 22Q12 12 22 12',
  生活: 'M4 21V4h11v17m0-13h5v13M2 21h20M8 8h3M8 12h3M8 16h3',
  景观: 'M12 2L5 11h3l-5 6h18l-5-6h3ZM12 17v5',
};
const icon = (k) => `<svg aria-hidden="true" class="ico" viewBox="0 0 24 24"><path d="${icons[k]}"/></svg>`;
$$('[data-i]').forEach((b) => {
  b.insertAdjacentHTML('afterbegin', icon(b.dataset.i));
  if (b.title) b.setAttribute('aria-label', b.title);
});
const views = [
  '',
  'https://www.720yun.com/vr/319j5OyaeO6',
  'https://www.720yun.com/t/0ac2cmf8yyv?scene_id=2013251',
  'https://www.720yun.com/t/ae72dmfgaew?scene_id=523443',
  'https://www.720yun.com/t/684jr5efkk2?scene_id=25627958',
  'https://www.720yun.com/t/d4bjz0yauu2?scene_id=8719187',
  'https://www.720yun.com/t/66626qrfjci?scene_id=943266',
  'https://www.720yun.com/t/66626qrfjci?scene_id=943269',
  'https://www.720yun.com/vr/de1209a6jy6',
  'https://www.720yun.com/vr/6e2jzswk5w7',
];
const titles = [
  '',
  '南院鸟瞰',
  '云梦广场中轴',
  '东院与北院',
  '图书馆前广场',
  '南院大门正面',
  '云梦广场',
  '南院大门俯视',
  '广场与门内水景',
  '中轴铺装与台阶',
];
const colors = { 教学: '#126d66', 景观: '#4b894d', 运动: '#c46536', 生活: '#5476a4' },
  catalog = Object.fromEntries(D.places.map((p) => [p.id, p]));
const presets = {
  南院: [877, 272, 668, 333, 14, 417],
  东院: [825, 336, -289, 353, 8, -615],
  北院: [1210, 288, -614, 716, 10, -904],
  全校: [1200, 1660, 70, 330, 2, -156],
};
const world = $('#world'),
  panel = $('#panel'),
  hint = $('#hint'),
  options = $('#options'),
  modal = $('#modal'),
  map = $('#map'),
  ctx = map.getContext('2d');
let mode = 'orbit',
  night = false,
  quarter = 1,
  selected = '',
  labels = true,
  anim = null,
  dirty = true,
  previous = 0,
  frame = 0,
  route = null,
  tour = null,
  toastTimer,
  filter = '全部',
  query = '',
  startId = 'gate',
  endId = 'library';
const eye = new V(),
  aim = new V(),
  head = new V(),
  ray = new T.Raycaster(),
  keys = {},
  fingers = new Map();
let yaw = 0,
  pitch = 0,
  stickX = 0,
  stickY = 0;
function toast(s) {
  let e = $('#notice');
  e.hidden = false;
  e.textContent = s;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => (e.hidden = true), 2700);
}
function requestDraw() {
  dirty = true;
  if (!frame) frame = requestAnimationFrame(loop);
}
function resize() {
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75, Math.sqrt(3500000 / (innerWidth * innerHeight))));
  renderer.setSize(innerWidth, innerHeight, false);
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  requestDraw();
}
function viewpoint(a, time = 950) {
  const dst = new V(...a.slice(0, 3)),
    target = new V(...a.slice(3));
  if (!time) {
    eye.copy(dst);
    aim.copy(target);
    anim = null;
  } else
    anim = {
      start: performance.now(),
      time,
      eye: eye.clone(),
      aim: aim.clone(),
      dst,
      target,
      arc: Math.min(260, eye.distanceTo(dst) * 0.17),
    };
  requestDraw();
}
function orbit(delta, angle, scale = 1) {
  const v = eye.clone().sub(aim),
    s = new T.Spherical().setFromVector3(v);
  s.theta += delta;
  s.phi = clamp(s.phi + angle, 0.025, 1.502);
  s.radius = clamp(s.radius * scale, 15, 4350);
  eye.copy(aim).add(v.setFromSpherical(s));
  eye.y = Math.max(eye.y, ground(eye.x, eye.z) + 3.4);
  requestDraw();
}
function look() {
  aim.set(
    eye.x + Math.cos(yaw) * Math.cos(pitch) * 20,
    eye.y + Math.sin(pitch) * 20,
    eye.z + Math.sin(yaw) * Math.cos(pitch) * 20,
  );
}
function translate(dx, dz) {
  let x = clamp(aim.x + dx, -500, 1090),
    z = clamp(aim.z + dz, -1280, 936),
    h = Math.max(0, ground(x, z));
  eye.x += x - aim.x;
  eye.z += z - aim.z;
  eye.y += h - aim.y;
  aim.set(x, h, z);
  eye.y = Math.max(eye.y, h + 3, ground(eye.x, eye.z) + 3);
}
// Entrance landmarks sit outside the building footprint layer.
function clearOfLandmarks(x, z, lastY) {
  if (x > -60 && x < 140 && z > 60 && z < 356 && !onJetty(x, z) && WF.pools.some((p) => inside(x, z, p)))
    return false;
  if (x > 477 && x < 570 && z > -713 && z < -650) {
    const [u, v] = bridgeCoords(x, z),
      [a, b] = mapLocal(x, z, ...BR.gate);
    if (Math.abs(a)<2.4 && ((Math.abs(b)>3.78 && Math.abs(b)<7.02) || (Math.abs(b)>10.08 && Math.abs(b)<21))) return false;
    if (lastY > 10 && ((Math.abs(u)<23.8 && Math.abs(Math.abs(v)-8)<.38) || (Math.abs(u)<21 && Math.abs(Math.abs(v)-3.54)<.19))) return false;
    if (lastY < 10 && Math.abs(v) < 7.29 && Math.abs(u) < 20) {
      if (Math.abs(u) > 14.15 || BR.piers.some((t) => Math.hypot(u - t, Math.abs(v) - 2.3) < 0.83))
        return false;
    }
  }
  if (x > 440 && x < 493 && z > -157 && z < -107) {
    const r = Math.hypot(x - 465, z + 132);
    if (r < 6.89 || (r > 22.12 && r < 23.19 && !(x > 480 && Math.abs(z + 132) < 6.14))) return false;
  }
  if (x > 319 && x < 374 && z > -295 && z < -253) {
    const r = Math.hypot(x - 346, z + 266),
      [u, v] = mapLocal(x, z, 346, -266, -Math.PI / 3);
    if (r > 8.52 && r < 13.15 && (Math.abs(v) > 1.61 || u < 0)) return false;
  }
  if (x > 625 && x < 662 && z > 741 && z < 767) {
    const [u, v] = yifuCoords(x, z);
    // The flights and the upper deck have railings along their exposed sides.
    if (v > yfSteps.runs[0][0] - 0.15 && v < yfSteps.landing + 0.19) {
      if (
        Math.abs(u) < 2.45 ||
        yfSteps.centers.some((mid, i) => Math.abs(Math.abs(u - mid) - yfSteps.widths[i] / 2) < 0.24)
      )
        return false;
      if (v > yfSteps.landing - 0.25 && Math.abs(u) > 7.1 && Math.abs(u) < 16.2) return false;
    }
  }
  const [u, v] = axisCoords(x, z),
    w = Math.abs(v);
  if (w > 53 || u > 181 || u < -262) return true;
  if (u > 73) {
    if (AX.basins.some((p) => inside(x, z, p))) return false;
    if (AX.columns.some(([a, b]) => (x - a) ** 2 + (z - b) ** 2 < 1.1 ** 2)) return false;
    if (Math.abs(u - AX.sign) < 2.8 && w < 12.48) return false;
    if (Math.abs(u - AX.sign - 2.5) < 0.62 && Math.abs(w - 17.5) < 0.62) return false;
    if (Math.abs(u - AX.gate - 0.65) < 4.38 && Math.abs(w - 5.84) < 0.86) return false;
    if (u > 127.75 && u < 138.75 && w > 10.24 && w < 27.6) return false;
    if (u > 81 && u < 124.25 && Math.abs(w - 8) < 1.95) return false;
  }
  if (Math.hypot(u, v) < AX.radius + 0.3) return false;
  if (w < 2.9 && AX.planters.some((t) => Math.abs(t - u) < 2.9)) return false;
  if (u >= -126 && u <= -93 && Math.abs(w - stairs.width / 2 - 0.32) < 0.7) return false;
  if (Math.abs(u-AX.flag[0])<3.05 && w<3.92) return false;
  return true;
}
function canWalk(x, z, lastY) {
  if (!clearOfLandmarks(x, z, lastY)) return false;
  const y = ground(x, z, lastY);
  if (lastY !== undefined && Math.abs(y - lastY) > 0.58) return false;
  if (y < 0.55 || x < X || x > X + W || z < Z || z > Z + H) return false;
  for (let [a, b, c, d, p] of footprints)
    if (x >= a && x <= c && z >= b && z <= d && inside(x, z, p)) return false;
  for (const [a, b, c, d, , rot] of D.domes) {
    const [u, v] = mapLocal(x, z, a, b, rot * DEG);
    if ((u / c) ** 2 + (v / d) ** 2 < 1) return false;
  }
  return true;
}
function nearest(x, z) {
  let best = Infinity,
    result;
  for (const q of D.nodes) {
    const ds = (q[0] - x) ** 2 + (q[1] - z) ** 2;
    if (ds < best && canWalk(...q)) {
      best = ds;
      result = q;
    }
  }
  return result;
}
function setMode(m) {
  const first = m === 'fly' || m === 'walk';
  anim = null;
  tour = null;
  hint.hidden = true;
  stickX = stickY = 0;
  Object.keys(keys).forEach((k) => delete keys[k]);
  if (first) {
    let p = catalog[selected],
      v = aim.clone().sub(eye);
    yaw = Math.atan2(v.z, v.x);
    pitch = m === 'walk' ? -0.03 : -0.34;
    if (m === 'walk') {
      // Start a free visit facing up one flight. Routed walks still use their actual start node.
      const visitYifu = !route && mode !== 'fly' && (selected === 'lab' || selected === 'workshop');
      const visitHill = !route && mode !== 'fly' && selected === 'hill';
      const visitPavilion = !route && mode !== 'fly' && selected === 'pavilion';
      const [x, z] = visitPavilion
        ? WF.jetty[0]
        : visitHill
          ? local(...hillStairs[0].start, hillStairs[0].angle)(-3.9, 0)
          : visitYifu
            ? selected === 'lab'
              ? yifuPoint(yfSteps.centers[0], -6.6)
              : yifuPoint(-71.8, -7)
            : nearest(
                ...(route
                  ? route.path[0]
                  : mode === 'fly'
                    ? [eye.x, eye.z]
                    : p
                      ? D.nodes[p.node]
                      : [488, 462]),
              );
      eye.set(x, ground(x, z) + 1.72, z);
      yaw =
        route && route.path[1]
          ? Math.atan2(route.path[1][1] - z, route.path[1][0] - x)
          : Math.atan2((p?.z ?? 475) - z, (p?.x ?? 364) - x);
      if (!route && mode !== 'fly') {
        if (selected === 'cross') yaw = Math.PI + BR.angle;
        if (selected === 'hope') yaw = BR.angle;
        if (selected === 'stage') {
          yaw = -PI / 3;
          pitch = 0.17;
        }
        if (selected === 'island') yaw = 0;
        if (selected === 'lake') yaw = Math.atan2(-3, 30);
        if (visitPavilion) yaw = -PI / 2;
      }
      if (visitHill) {
        yaw = hillStairs[0].angle;
        pitch = 0.16;
      }
      if (visitYifu) {
        yaw = PI / 2 + YF.angle;
        pitch = selected === 'lab' ? 0.14 : 0.055;
      }
    } else if (mode === 'walk') {
      eye.y += 32;
    } else if (mode !== 'fly') {
      eye.lerp(aim, 0.53);
      eye.y = clamp(eye.y, ground(eye.x, eye.z) + 30, 165);
    }
    look();
    hidePanel();
    hint.innerHTML = matchMedia('(pointer:coarse)').matches
      ? '左侧摇杆移动 · 拖动画面转向'
      : 'WASD 移动　拖动转向　Shift 加速' + (m === 'fly' ? '　空格 / C 升降' : '');
    hint.hidden = false;
  } else if (mode === 'walk' || mode === 'fly') {
    aim.set(eye.x + Math.cos(yaw) * 65, ground(eye.x, eye.z), eye.z + Math.sin(yaw) * 65);
    eye.y += 85;
    eye.x -= Math.cos(yaw) * 70;
    eye.z -= Math.sin(yaw) * 70;
  }
  mode = m;
  if (route) drawRoute();
  document.body.classList.toggle('first', first);
  $('#stick').hidden = !first;
  $('#lift').hidden = m !== 'fly';
  $$('[data-mode]').forEach((b) => b.classList.toggle('active', b.dataset.mode === m));
  requestDraw();
}
function changeView(k) {
  setMode('orbit');
  selected = '';
  hidePanel();
  $('#regions').hidden = true;
  viewpoint(
    k === Object.keys(presets)[3] && camera.aspect < 1.1
      ? [277, Math.max(2690, 1710 / camera.aspect), -25, 277, 1, -142]
      : presets[k],
  );
}
function travel(dt) {
  let dx = (keys.KeyD || keys.ArrowRight ? 1 : 0) - (keys.KeyA || keys.ArrowLeft ? 1 : 0) + stickX,
    dz = (keys.KeyW || keys.ArrowUp ? 1 : 0) - (keys.KeyS || keys.ArrowDown ? 1 : 0) + stickY,
    up = (keys.Space ? 1 : 0) - (keys.KeyC ? 1 : 0);
  if (!dx && !dz && !up) {
    if(mode!=='walk' || anim) return false;
    const dy=ground(eye.x, eye.z, eye.y-1.72)+1.72-eye.y;
    if(Math.abs(dy)<.001) return false;
    eye.y += dy*(1-Math.exp(-13*dt));
    look();
    return true;
  }
  const boost = keys.ShiftLeft || keys.ShiftRight ? 3 : 1,
    speed = (dt * boost) / Math.max(1, Math.hypot(dx, dz));
  if (mode === 'orbit') {
    const v = aim.clone().sub(eye),
      a = Math.atan2(v.z, v.x),
      s = speed * Math.max(20, v.length() * 0.6);
    translate((Math.cos(a) * dz - Math.sin(a) * dx) * s, (Math.sin(a) * dz + Math.cos(a) * dx) * s);
  } else if (mode === 'fly' || mode === 'walk') {
    let s = speed * (mode === 'walk' ? 5 : 50),
      x = clamp(eye.x + (Math.cos(yaw) * dz - Math.sin(yaw) * dx) * s, X + 3, X + W - 3),
      z = clamp(eye.z + (Math.sin(yaw) * dz + Math.cos(yaw) * dx) * s, Z + 3, Z + H - 3);
    if (mode === 'walk') {
      // A boosted or wheel step can span a complete handrail. Test intermediate positions too.
      const count = Math.max(1, Math.ceil(Math.hypot(x - eye.x, z - eye.z) / 0.22)),
        stepX = (x - eye.x) / count,
        stepZ = (z - eye.z) / count;
      const lastEyeY = eye.y;
      for (let i = 0; i < count; i++) {
        const foot = eye.y - 1.72;
        if (canWalk(eye.x + stepX, eye.z, foot)) eye.x += stepX;
        if (canWalk(eye.x, eye.z + stepZ, foot)) eye.z += stepZ;
        eye.y = ground(eye.x, eye.z, foot) + 1.72;
      }
      eye.y += clamp((lastEyeY-eye.y)*Math.exp(-13*dt),-.23,.23);
    } else {
      eye.x = x;
      eye.z = z;
      eye.y = clamp(eye.y + up * s, Math.max(0, ground(x, z)) + 2, 900);
    }
    look();
  }
  return true;
}
const labelPriority = [
  'library',
  'plaza',
  'forecourt',
  'arena',
  'lotus',
  'pavilion',
  'hospital',
  'field',
  't15',
  't12',
  't17',
  't18',
  't19',
  't8',
  'hope',
  'roundabout',
  'gate',
  'hill',
  'eastfield',
  'oldlib',
  'northfield',
  'north',
  'island',
  's1',
  's7',
  'e2',
  'pond',
  'gym',
  'grove',
  'slope',
  't5',
  't7',
  'lake',
  'village',
  'lab',
  'eastgym',
  'stage',
  'hub',
  'bridge',
  's13',
  'cross',
  't9',
];
const pinEls = {};
for (const p of D.places) {
  let el = document.createElement('button');
  el.className = 'pin';
  el.style.setProperty('--tone', colors[p.cat]);
  el.innerHTML = icon(p.cat) + p.name;
  el.onclick = () => detail(p.id);
  el.hidden = true;
  $('#pins').append(el);
  pinEls[p.id] = el;
}
// The rear workshop is often completely hidden by the two taller wings.
const labSurfaces = targets.filter((o) => o.userData.ids?.includes('lab'));
const pinRay = new T.Raycaster();
function behindLab(point) {
  pinRay.set(eye, point.clone().sub(eye).normalize());
  pinRay.far = point.distanceTo(eye);
  return pinRay
    .intersectObjects(labSurfaces, false)
    .some((h) => h.object.userData.ids[h.faceIndex] === 'lab');
}
function drawPins() {
  const width = innerWidth,
    height = innerHeight,
    narrow = width < 760,
    used = [],
    visible = new Set(),
    range = eye.distanceTo(aim),
    first = mode === 'walk' || mode === 'fly';
  let ids = [
    selected,
    ...(route ? [route.a, route.b] : []),
    ...(range > 1050
      ? ['library', 'eastfield', 'north', 'arena', 'northfield', 'island', 'oldlib', 'field', 'plaza']
      : labelPriority),
    ...(range < 340 || first ? Object.keys(catalog) : []),
  ];
  if (labels)
    for (const id of new Set(ids)) {
      const p = catalog[id];
      if (!p) continue;
      let main = selected === id || (route && (route.a === id || route.b === id)),
        el = pinEls[id],
        y =
          topByPlace[id] ||
          ground(p.x, p.z) +
            ({ arena: 21, gym: 17, hill: 4.5, gate: 17.5, plaza: 5.2, forecourt: 1.1 }[id] || 2);
      const point = new V(p.x, y + 1, p.z);
      if (first && point.distanceTo(eye) > (mode === 'walk' ? 170 : 430)) continue;
      if (!main && !first && point.distanceTo(aim) > range * 0.93) continue;
      if (id === 'workshop' && behindLab(point)) continue;
      point.project(camera);
      const x = Math.round(((point.x + 1) * width) / 2),
        v = Math.round(((1 - point.y) * height) / 2),
        w = p.name.length * (narrow ? 11 : 12) + 38;
      if (
        point.z > 1 ||
        point.z < -1 ||
        x < w / 2 + 10 ||
        x > width - w / 2 - 10 ||
        v < (narrow ? 115 : 135) ||
        v > height - 82 ||
        (!panel.hidden &&
          x < panel.getBoundingClientRect().right + w / 2 + 6 &&
          v > panel.getBoundingClientRect().top - 8) ||
        (x < 220 && v > height - 190 && panel.hidden) ||
        (x > width - 85 && v > height - 230)
      )
        continue;
      if (
        used.some(([a, b, c]) => Math.abs(x - a) < (w + c) / 2 + 19 && Math.abs(v - b) < (narrow ? 55 : 65))
      )
        continue;
      el.hidden = false;
      el.classList.toggle('chosen', !!main);
      el.style.left = x + 'px';
      el.style.top = v + 'px';
      used.push([x, v, w]);
      visible.add(id);
      if (visible.size >= (narrow ? 4 : first ? 5 : range > 950 ? 8 : 7)) break;
    }
  for (let id in pinEls) if (!visible.has(id)) pinEls[id].hidden = true;
}
const atlas = document.createElement('canvas');
atlas.width = 960;
atlas.height = 1240;
{
  let c = atlas.getContext('2d');
  c.scale(0.5, 0.5);
  c.translate(-X, -Z);
  function shape(p, fill, line, width) {
    c.beginPath();
    for (let [x, z] of p) c.lineTo(x, z);
    if (fill) {
      c.fillStyle = fill;
      c.fill();
    }
    if (line) {
      c.strokeStyle = line;
      c.lineWidth = width;
      c.stroke();
    }
  }
  c.fillStyle = '#90cbd3';
  c.fillRect(X, Z, W, H);
  shape([...D.shore, [560, -1650], [1550, -1600], [1580, 1320], [-990, 1270], [-660, 786]], '#c5dcb6');
  WF.pools.forEach((p) => shape(p, '#65a99c'));
  D.ponds.forEach((p) => shape(p, '#90cbd3'));
  for (const p of D.paving) shape(p,'#c1c7c5');
  shape(AX.mouth.map(q=>axisPoint(...q)),'#f7efdc');
  shape(YF.yard, '#d1d2cd');
  for (const [x, z, r, b, , rot] of D.domes) {
    c.beginPath();
    c.ellipse(x, z, r, b, rot * DEG, 0, 2 * PI);
    c.fillStyle = '#8299a5';
    c.fill();
  }
  for (const [x, z, r, color] of [
    [346, -266, 10, '#d4937e'],
    [465, -132, 22, '#eee8de'],
    [465, -132, 7, '#90cbd3'],
    [550, -14, 14, '#80af6d'],
  ]) {
    c.beginPath();
    c.arc(x, z, r, 0, PI * 2);
    c.fillStyle = color;
    c.fill();
  }
  for (let [w, p] of D.roads) shape(p, null, '#fffef2', Math.max(5, w));
  for (const [p, w, id] of D.site.decks) shape(p, null, id === 'cross' ? '#627e92' : '#f7efdc', w);
  shape(
    AX.forecourt.map((q) => axisPoint(...q)),
    '#f7efdc',
  );
  shape(
    [
      [-125, -15],
      [148, -15],
      [148, 15],
      [-125, 15],
    ].map((q) => axisPoint(...q)),
    '#f7efdc',
  );
  for (const basin of AX.basins) shape(basin, '#79b7c2');
  c.beginPath();
  c.arc(AX.x, AX.z, 19.7, 0, 2 * PI);
  c.fillStyle = '#89b676';
  c.fill();
  c.lineWidth = 9;
  c.strokeStyle = '#f7efdc';
  c.stroke();
  for (const u of stairs.starts) shape([axisPoint(u, -15), axisPoint(u, 15)], null, '#bead9d', 1.8);
  shape([axisPoint(AX.sign, -11.5), axisPoint(AX.sign, 11.5)], null, '#9d5446', 3);
  for (let [id, , , , p] of D.buildings)
    shape(p, id === 'workshop' ? '#669cc1' : '#94a59c', '#e3e9dc', id === 'lab' ? 0.3 : 2);
  for (let [x, z, r, b, a] of D.tracks) {
    c.beginPath();
    c.ellipse(x, z, r, b, a * DEG, 0, Math.PI * 2);
    c.strokeStyle = '#d38860';
    c.lineWidth = 9;
    c.stroke();
  }
}
let mapView;
function drawMap() {
  let first = mode === 'fly' || mode === 'walk',
    v = first ? eye : aim,
    s = clamp(365 / (first ? 730 : eye.distanceTo(aim) * 1.65), 0.124, 0.57),
    x = v.x,
    z = v.z;
  mapView = { x, z, s };
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = '#a7d4d7';
  ctx.fillRect(0, 0, 400, 304);
  ctx.translate(200, 152);
  ctx.scale(s, s);
  ctx.translate(-x, -z);
  ctx.drawImage(atlas, X, Z, W, H);
  if (route) {
    ctx.beginPath();
    for (let q of route.path) ctx.lineTo(...q);
    ctx.lineWidth = 5 / s;
    ctx.strokeStyle = '#076e6f';
    ctx.stroke();
  }
  const a = Math.atan2(aim.z - eye.z, aim.x - eye.x);
  ctx.translate(x, z);
  ctx.rotate(a);
  ctx.scale(1 / s, 1 / s);
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.arc(0, 0, 79, -0.56, 0.56);
  ctx.closePath();
  ctx.fillStyle = '#07766642';
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(20, 0);
  ctx.lineTo(-12, -13);
  ctx.lineTo(-6, 0);
  ctx.lineTo(-12, 13);
  ctx.closePath();
  ctx.lineWidth = 4;
  ctx.strokeStyle = 'white';
  ctx.stroke();
  ctx.fillStyle = '#006b60';
  ctx.fill();
  $('#compass svg').style.transform = `rotate(${-a - PI / 2}rad)`;
  $('#regName').textContent =
    !first && eye.distanceTo(aim) > 1450
      ? '全校'
      : z > -140
        ? '南院'
        : x > 510 && z < -580
          ? '北院'
          : '东院';
}
const campusMotion = campusLife();
const urlArgs = new URLSearchParams(location.search);
let manualMotion = /^[01]$/.test(urlArgs.get('motion')),
  motion = manualMotion ? urlArgs.get('motion') === '1' : !weather.reduced.matches,
  lastTick = 0,
  framing = false;
weather.reduced.addEventListener('change', () => {
  if (!manualMotion) {
    motion = !weather.reduced.matches;
    syncEnvironment();
  }
});
document.addEventListener('visibilitychange', () => {
  previous = performance.now();
  if (!document.hidden) requestDraw();
});
modal.addEventListener('close', requestDraw);
function loop(now) {
  frame = 0;
  let dt = clamp((now - previous) / 1000, 0, 0.12);
  previous = now;
  let moving = travel(dt);
  if (anim) {
    let t = clamp((now - anim.start) / anim.time, 0, 1),
      f = t * t * (3 - 2 * t);
    eye.lerpVectors(anim.eye, anim.dst, f);
    eye.y += Math.sin(PI * f) * anim.arc;
    aim.lerpVectors(anim.aim, anim.target, f);
    if (t === 1) anim = null;
    dirty = true;
  }
  if (tour && !tour.paused && !anim) {
    tour.elapsed += dt;
    orbit(dt * 0.094, 0);
    if (tour.elapsed > 4.9) tourStep(1);
  }
  const alive = motion && !document.hidden && !modal.open;
  const updateOverlay = dirty || moving;
  if (alive) {
    air.clock.value += dt;
    if (now - lastTick >= 40) {
      dirty = true;
      lastTick = now;
    }
  }
  if (dirty || moving) {
    if (innerWidth < 760 && innerHeight > 550 && !panel.hidden && panel.classList.contains('placeCard')) {
      camera.setViewOffset(
        innerWidth,
        innerHeight,
        0,
        Math.round((innerHeight - panel.getBoundingClientRect().top - 55) / 2),
        innerWidth,
        innerHeight,
      );
    } else if (labPanelWidth()) {
      camera.setViewOffset(
        innerWidth,
        innerHeight,
        -Math.round(labPanelWidth() / 2),
        0,
        innerWidth,
        innerHeight,
      );
    } else if (camera.view?.enabled) camera.clearViewOffset();
    camera.position.copy(eye);
    camera.lookAt(aim);
    camera.updateMatrixWorld();
    renderScene();
    if (updateOverlay && !framing) {
      drawPins();
      drawMap();
    }
    dirty = false;
    if (window.groundLoaded) {
      $('#load').hidden = true;
      window.campusReady = true;
    }
  }
  if (!frame && (alive || anim || moving || (tour && !tour.paused))) frame = requestAnimationFrame(loop);
}
function initialCamera() {
  const arg = new URLSearchParams(location.search).get('camera');
  if (Object.hasOwn(catalog, arg)) {
    selected = arg;
    return siteView(arg);
  }
  const key = { south: 0, east: 1, north: 2, all: 3 }[arg];
  if (Number.isInteger(key)) return Object.values(presets)[key];
  const v = arg?.split(',').map(Number);
  return v?.length === 6 && v.every((a) => Number.isFinite(a) && Math.abs(a) < 6000) && v[1] > 0
    ? v
    : presets.南院;
}
window.addEventListener('resize', resize);
resize();
viewpoint(initialCamera(), 0);
// Place directory, linked photographs and an optional reference panorama for each precinct.
function hidePanel() {
  panel.hidden = true;
  document.body.classList.remove('panel');
  requestDraw();
}
function showPanel(title, html, back = false) {
  panel.classList.toggle('placeCard', back);
  panel.innerHTML =
    `<div class="title">${back ? `<button id="back" aria-label="返回搜索">${icon('back')}</button>` : ''}<span>${title}</span><button class="close" aria-label="关闭">${icon('close')}</button></div>` +
    html;
  panel.hidden = false;
  panel.scrollTop = 0;
  document.body.classList.add('panel');
  panel.querySelector('.close').onclick = hidePanel;
  if (back) $('#back').onclick = directory;
  requestDraw();
}
function directory() {
  if (mode !== 'orbit') setMode('orbit');
  showPanel(
    '校园地点',
    `<label class="field">${icon('search')}<input id="kw" placeholder="搜索楼名、编号或地标" autocomplete="off"></label><div class="tabs">${['全部', '教学', '生活', '运动', '景观'].map((k) => `<button data-cat="${k}">${k}</button>`).join('')}</div><small id="count"></small><div class="list" id="results"></div>`,
  );
  let input = $('#kw');
  input.value = query;
  input.oninput = () => {
    query = input.value;
    listPlaces();
  };
  input.onkeydown = (e) => {
    if (!e.isComposing && e.key === 'Enter') $('#results button')?.click();
  };
  $$('[data-cat]').forEach(
    (b) =>
      (b.onclick = () => {
        filter = b.dataset.cat;
        listPlaces();
      }),
  );
  listPlaces();
  input.focus();
  input.select();
}
function listPlaces() {
  const normal = (s) =>
    s
      .replaceAll('号', '')
      .replaceAll('栋', '')
      .replaceAll('宿舍楼', '公寓').replaceAll('宿舍', '公寓')
      .replaceAll('学生', '')
      .replace(/\s/g, '');
  let q = normal(query),
    arr = D.places.filter(
      (p) =>
        (filter === '全部' || p.cat === filter) &&
        normal(
          p.name +
            p.cat +
            ({
              plaza: '至善穷理题石校训石大石头',
              gate: '校门南院正门东大门',
              lab: '逸夫楼',
              t12: '图书馆附楼十二教',
              t17: '十七教',
              t18: '十八教',
              t19: '十九教',
              gym: '体育副馆球赛篮球馆',
              arena: '游泳池游泳中心',
              cross: '学院路天桥',
              hope: '东院大门',
              eastfield: '东院田径场东苑操场',
              stage: '湖滨舞台',
              island: '东南交界水上看台',
              roundabout: '绿化环岛',
              workshop: '实习工厂铁皮厂房',
            }[p.id] || ''),
        ).includes(q),
    );
  $$('[data-cat]').forEach((b) => b.classList.toggle('active', b.dataset.cat === filter));
  $('#count').textContent = arr.length
    ? `共 ${arr.length} 个地点`
    : '没有找到匹配的地点，试试其他名称或分类';
  $('#results').innerHTML = arr
    .map(
      (p) =>
        `<button data-id="${p.id}" style="--tone:${colors[p.cat]}">${icon(p.cat)}${p.name}<small>${p.cat}</small></button>`,
    )
    .join('');
  $('#results').scrollTop = 0;
  $$('#results button').forEach((b) => (b.onclick = () => detail(b.dataset.id)));
}
const references = {
  teaching: '17、18、19号教学楼',
  sports: '体育馆与游泳馆',
  swim: '湖畔双馆',
  bridge: '学院桥与希望门',
  stage: '水上舞台',
  corner: '东南角',
  nine: '9号教学楼',
  lotus: '荷花池与南院双馆',
  snow: '岳阳校园雪景',
};
function photo(pic) {
  if (references[pic]) {
    const both = pic === 'sports' || pic === 'swim';
    modal.className = 'photoView';
    modal.innerHTML = `<div class="title"><span>${references[pic]} · 实景参考</span><button class="close" aria-label="关闭">${icon('close')}</button></div><img alt="${references[pic]}" src="${MEDIA[pic]}">${both ? '<div class="between"><button id="otherHall">切换场馆实景</button></div>' : ''}`;
    if (!modal.open) modal.showModal();
    modal.querySelector('.close').onclick = () => modal.close();
    if (both) $('#otherHall').onclick = () => photo(pic === 'swim' ? 'sports' : 'swim');
    return;
  }
  if (pic === 'yifu') {
    modal.className = 'photoView';
    modal.innerHTML = `<div class="title"><span>逸夫实验楼 · 正面实景</span><button class="close" aria-label="关闭">${icon('close')}</button></div><img src="${MEDIA.yifu}" alt="正面实景，双环玻璃连廊和两列入口台阶">`;
    modal.showModal();
    modal.querySelector('.close').onclick = () => modal.close();
    return;
  }
  const pics = Object.keys(MEDIA).filter((k) => /^\d+$/.test(k));
  let i = pics.indexOf(String(pic));
  modal.className = 'photoView';
  modal.innerHTML = `<div class="title"><span>校园航拍 · DJI_${String(pic).padStart(4, '0')}</span><button class="close" aria-label="关闭">${icon('close')}</button></div><img alt="航拍环境参照" src="${MEDIA[pic]}"><div class="between"><button id="prev">上一张</button><small>${i + 1} / ${pics.length}　2025.06.26</small><button id="next">下一张</button></div>`;
  if (!modal.open) modal.showModal();
  modal.querySelector('.close').onclick = () => modal.close();
  $('#prev').onclick = () => photo(pics[(i + pics.length - 1) % pics.length]);
  $('#next').onclick = () => photo(pics[(i + 1) % pics.length]);
}
function axialView(u, y, v, a, b, c = 0) {
  let [x, z] = axisPoint(u, v),
    [tx, tz] = axisPoint(a, c);
  return [x, y, z, tx, b, tz];
}
function specialView(id) {
  return {
    lotus: [-134, 165, 435, 49, 5, 213],
    pavilion: [30, 14.5, 307, 54, 9.6, 328],
    lake: [283, 10.5, 10, 327, 3, 4],
    hospital: [278, 28, 123, 322, 14, 185],
    bridge: [-10, 21, 226, 83, 9, 186],
    hill: [380, 116, 553, 428, 26, 654],
    t19: [48, 83, 417, 182, 24, 350],
    t18: [50, 99, 461, 211, 23, 370],
    t17: [96, 85, 504, 239, 22, 395],
    t12: [416, 83, 325, 350, 29, 418],
    t9: [648, 45, 719, 568, 26, 690],
    t8: [631, 53, 653, 539, 26, 624],
    t7: [566, 70, 602, 498, 25, 550],
    arena: [10, 65, 145, 143, 20, 236],
    gym: [129, 60, -5, 213, 13, 147],
    stage: [347, 7.8, -285, 345.5, 2.45, -266],
    island: [374, 58, -100, 467, 2, -134],
    roundabout: [478, 73, 33, 550, 4, -14],
    cross: [553, 15.2, -718, 528, 13.4, -684],
    hope: [531, 16.1, -684, 495, 19.3, -676.6],
    north: [583, 20.6, -703, 641, 23.8, -715.6],
    eastfield: [379, 75, -663, 278, 7, -568],
  }[id];
}
function labPanelWidth() {
  return innerWidth >= 760 &&
    !panel.hidden &&
    panel.classList.contains('placeCard') &&
    (selected === 'lab' || selected === 'workshop' || specialView(selected))
    ? panel.getBoundingClientRect().right
    : 0;
}
function siteView(id, card = false) {
  const narrow = camera.aspect < 0.8;
  if (/^s2[1-3]$/.test(id)) {
    const p=catalog[id], zoom=Math.max(1,1.37/camera.aspect);
    return [p.x-16*zoom,ground(p.x,p.z)+31*zoom,p.z-75*zoom,p.x,ground(p.x,p.z)+11,p.z];
  }
  const custom = specialView(id);
  if (custom) {
    const aspect = (innerWidth - (card ? labPanelWidth() : 0)) / innerHeight;
    const zoom = Math.max(1, (id === 'north' ? 1.72 : 1.4) / aspect);
    // Keep the camera above the approach embankment on portrait screens.
    if (id === 'cross' && zoom > 1.18)
      return [538 + 15 * zoom, 15 + (zoom - 1) * 18, -687 - 31 * zoom, 523, 13.6, -684];
    for (let i = 0; i < 3; i++) custom[i] = custom[i + 3] + zoom * (custom[i] - custom[i + 3]);
    // Pulling back from a low eye towards a tall facade otherwise goes underground.
    if (id === 'hope') custom[1] = 16.1 + (zoom - 1) * 9;
    if (id === 'north') custom[1] = 20.6 + (zoom - 1) * 14;
    return custom;
  }
  if (id === 'lab' || id === 'workshop') {
    const aspect = (innerWidth - (card ? labPanelWidth() : 0)) / innerHeight;
    const fit = 1 / (Math.tan((camera.fov * DEG) / 2) * aspect);
    if (id === 'lab') {
      const distance = Math.max(85, fit * 74);
      return [643.4, 36 + Math.max(0, distance - 105) * 0.51, 743 - distance, 643.7, 23, 756];
    }
    const scale = Math.max(1, (fit * 110) / 175);
    return [644 + 6 * scale, 19 + 171 * scale, 774 - 36 * scale, 644, 18, 774];
  }
  if (id === 'gate') {
    // Fit both ends of the curved portico, including a margin beyond its 90 m span.
    const halfFov = Math.tan((camera.fov * DEG) / 2),
      u = Math.max(217, AX.gate + 16 + 49 / (halfFov * camera.aspect)),
      lift = clamp((u - 217) / 175, 0, 1);
    return axialView(u, 12.7 + 35 * lift, 0, 134, 13.9);
  }
  if (id === 'plaza') return narrow ? axialView(39, 14.5, 3, 0, 10.9) : axialView(24, 13.6, 3, 0, 10.55);
  if (id === 'forecourt')
    return narrow ? axialView(12, 100, 4, -169, 14) : axialView(-29, 63, 23, -162, 16);

  let p = catalog[id],
    r =
      {
        field: 257,
        arena: 195,
        pond: 229,
        eastfield: 245,
        northfield: 186,
        village: 282,
        north: 245,
        lake: 198,
        t12: 166,
      }[id] || 133,
    h = Math.max(1, ground(p.x, p.z));
  if (id === 'library')
    return camera.aspect < 0.78 ? [589, 85, 492, 362, 38, 456] : [526, 73, 488, 362, 38, 458];
  return [p.x + r * 0.78, h + r * 0.64, p.z + r * 0.51, p.x, h + (topByPlace[p.id] ? 8 : 2), p.z];
}
function detail(id) {
  let p = catalog[id];
  setMode('orbit');
  selected = id;
  const reference = id === 'hill' || p.pic === 'yifu' || !!references[p.pic];
  const yifuViews =
    id === 'lab' || id === 'workshop'
      ? `<div class="actions"><button id="yifuFront" class="secondary">正面入口</button><button id="yifuAbove" class="secondary">俯看双院与厂房</button></div>`
      : '';
  showPanel(
    p.name,
    `${p.pic ? `<button class="photo${reference ? ' widePhoto' : ''}" title="放大图片"><img src="${MEDIA[p.pic]}" alt="${p.name}${reference ? '实景' : '周边航拍参考'}"><span>${reference ? '查看实景' : '查看周边航拍'} ↗</span></button>` : ''}<div class="between"><span class="tag">${p.cat}</span>${p.view ? `<a target="_blank" rel="noopener noreferrer" href="${views[p.view]}">720 云 · ${titles[p.view]} ↗</a>` : ''}</div><p>${p.desc || '主体位置依据校园总图绘制，建筑高度、用途及立面细节待现场核实。'}</p>${yifuViews}${id === 'cross' || id === 'hope' ? '<div class="actions"><button class="secondary" id="underpass">从桥下学院路步行</button></div>' : ''}<div class="actions"><button id="start" class="secondary">设为起点</button><button id="end" class="primary">${icon('route')} 到这里</button></div><div class="actions"><button id="enterWalk" class="secondary">${icon('walk')} ${id === 'pavilion' ? '沿亭桥步行' : id === 'lake' ? '沿栈道步行' : id === 'hill' ? '从坡脚登阶' : id === 'workshop' ? '沿楼间道路步行' : id === 'lab' ? '从台阶下步行' : id === 'hope' || id === 'cross' ? '沿桥面步行' : '在附近步行'}</button></div>`,
    true,
  );
  viewpoint(siteView(id, true));
  if ($('#underpass'))
    $('#underpass').onclick = () => {
      clearRoute();
      setMode('walk');
      const [x, z] = local(BR.x, BR.z, BR.angle)(5.4, -29);
      eye.set(x, ground(x, z, BR.road) + 1.72, z);
      yaw = BR.angle + PI / 2;
      pitch = 0.065;
      look();
      requestDraw();
    };
  if (p.pic) $('.photo').onclick = () => photo(p.pic);
  if (yifuViews) {
    const switchView = (target) => {
      hidePanel();
      selected = target;
      viewpoint(siteView(target));
    };
    $('#yifuAbove').onclick = () => switchView('workshop');
    $('#yifuFront').onclick = () => switchView('lab');
  }
  $('#start').onclick = () => {
    clearRoute();
    startId = id;
    if (endId === id) endId = id === 'library' ? 'gate' : 'library';
    navigation();
  };
  $('#end').onclick = () => {
    clearRoute();
    endId = id;
    if (startId === id) startId = id === 'gate' ? 'library' : 'gate';
    navigation();
    planRoute();
  };
  $('#enterWalk').onclick = () => {
    clearRoute();
    setMode('walk');
  };
}
// Undirected, weighted road network. A* uses straight-line distance as a lower bound.
// ROUTE_ALGORITHM_BEGIN
const graph = D.nodes.map(() => []),
  distance = (i, j) => Math.hypot(D.nodes[i][0] - D.nodes[j][0], D.nodes[i][1] - D.nodes[j][1]);
for (const [i, j] of D.edges) {
  let w = distance(i, j);
  graph[i].push([j, w]);
  graph[j].push([i, w]);
}
function shortest(a, b) {
  const prev = new Int32Array(graph.length).fill(-1),
    cost = new Float64Array(graph.length).fill(Infinity),
    open = new Set([a]);
  cost[a] = 0;
  while (open.size) {
    let u,
      min = Infinity;
    for (const i of open) {
      const f = cost[i] + distance(i, b);
      if (f < min) {
        min = f;
        u = i;
      }
    }
    if (u === b) break;
    open.delete(u);
    for (const [v, w] of graph[u]) {
      const f = cost[u] + w;
      if (cost[v] <= f) continue;
      cost[v] = f;
      prev[v] = u;
      open.add(v);
    }
  }
  const path = [];
  for (let i = b; i !== -1; i = prev[i]) path.push(D.nodes[i]);
  return { path: path.reverse(), length: cost[b] };
}
// ROUTE_ALGORITHM_END
function clearRoute() {
  for (let o of routeLayer.children.slice()) {
    routeLayer.remove(o);
    o.geometry.dispose();
    o.material.dispose();
  }
  route = null;
  $('#navigate').classList.remove('active');
  requestDraw();
}
function navigation() {
  if (mode !== 'orbit') setMode('orbit');
  const select = (id, label, k) =>
    `<select id="${id}" aria-label="${label}">${D.places.map((p) => `<option value="${p.id}" ${k === p.id ? 'selected' : ''}>${label} · ${p.name}</option>`).join('')}</select>`;
  showPanel(
    '步行导航',
    `<div class="routeFields">${select('from', '起点', startId)}${select('to', '终点', endId)}<button id="swap" title="交换起点终点">${icon('swap')}</button></div><div class="actions"><button class="primary" id="plan">${icon('route')} 规划路线</button><button id="clear" class="secondary">清除路线</button></div><div id="summary"></div><p class="sub">按模型道路估算，起终点吸附至附近道路。仅供虚拟漫游，实际通行请以校内指引为准。</p>`,
  );
  function changed() {
    startId = $('#from').value;
    endId = $('#to').value;
    clearRoute();
    $('#summary').innerHTML = '';
  }
  $('#from').onchange = $('#to').onchange = changed;
  $('#swap').onclick = () => {
    let a = $('#from'),
      b = $('#to');
    [a.value, b.value] = [b.value, a.value];
    changed();
  };
  $('#plan').onclick = planRoute;
  $('#clear').onclick = () => {
    clearRoute();
    $('#summary').innerHTML = '';
    selected = '';
  };
  if (route) routeInfo();
}
function routeInfo() {
  let { length } = route;
  $('#summary').innerHTML =
    `<p class="sub">模拟路线，仅供云逛，请勿用于实地导航。</p><div class="routeInfo"><strong>${length > 999 ? (length / 1000).toFixed(2) + ' 公里' : Math.round(length) + ' 米'}</strong>　约 ${Math.max(1, Math.ceil(length / 75))} 分钟</div><div class="actions"><button class="secondary" id="startWalk">${icon('walk')} 从起点步行</button></div>`;
  $('#startWalk').onclick = () => setMode('walk');
}
function drawRoute() {
  for (const o of routeLayer.children.slice()) {
    routeLayer.remove(o);
    o.geometry.dispose();
    o.material.dispose();
  }
  const p = route.path,
    close = mode === 'walk' || mode === 'fly',
    width = close ? 0.84 : route.width;
  let rim = ribbon(p, width * 1.46, 0xf7fffb, close ? 0.08 : 0.92, routeLayer),
    stroke = ribbon(p, width, 0x0879e1, close ? 0.11 : 1.16, routeLayer);
  if (!close) {
    [rim, stroke].forEach((o, k) => {
      o.material.depthTest = false;
      o.material.depthWrite = false;
      o.renderOrder = 100 + k;
    });
  }
  for (const [i, color] of [
    [0, 0x00a27a],
    [p.length - 1, 0xf0603b],
  ]) {
    let [px, pz] = p[i],
      o = mesh(
        new T.CylinderGeometry(width * 1.31, width * 1.31, close ? 0.12 : 0.6, 24),
        new T.MeshBasicMaterial({ color, depthTest: close }),
        routeLayer,
      );
    o.position.set(px, ground(px, pz) + (close ? 0.15 : 1.8), pz);
    o.renderOrder = 102;
  }
}
function planRoute() {
  clearRoute();
  let a = catalog[startId],
    b = catalog[endId];
  $('#summary').innerHTML = '';
  if (a.node === b.node) {
    toast(a === b ? '请选择不同的起点和终点' : '这两个地点共用同一处道路入口');
    return;
  }
  let data = shortest(a.node, b.node);
  if (!Number.isFinite(data.length)) {
    toast('这两个地点之间暂时没有连通的模型道路');
    return;
  }
  route = { a: a.id, b: b.id, ...data };
  selected = '';
  $('#navigate').classList.add('active');
  routeInfo();
  let p = route.path,
    xx = p.map((q) => q[0]),
    zz = p.map((q) => q[1]);
  let x1 = Math.min(...xx),
    x2 = Math.max(...xx),
    z1 = Math.min(...zz),
    z2 = Math.max(...zz),
    x = (x1 + x2) / 2,
    z = (z1 + z2) / 2;
  let r = Math.max(155, (z2 - z1) * 1.59, ((x2 - x1) * 1.73) / camera.aspect);
  r = Math.min(3370, r);
  route.width = clamp(r / 152, 2.8, 14);
  drawRoute();
  if (innerWidth < 760) hidePanel();
  else x -= r * 0.112;
  viewpoint([x, r + 25, z + r * 0.25, x, 7, z], 1050);
}
const tourStops = [
  'gate',
  'plaza',
  'forecourt',
  'library',
  't7',
  't8',
  't9',
  'lab',
  't15',
  't12',
  't18',
  'field',
  'lotus',
  'pavilion',
  'arena',
  'gym',
  'hospital',
  'lake',
  'hill',
  'island',
  'stage',
  'eastfield',
  'oldlib',
  'hope',
  'cross',
  'northfield',
];
function tourStep(delta) {
  tour.i = (tour.i + delta + tourStops.length) % tourStops.length;
  tour.elapsed = 0;
  let id = tourStops[tour.i];
  selected = id;
  viewpoint(siteView(id), 1650);
  tourHint();
}
function tourHint() {
  hint.hidden = false;
  hint.innerHTML = `<b>${tour.i + 1} / ${tourStops.length}　${catalog[selected].name}</b><button id="pause">${tour.paused ? '继续' : '暂停'}</button><button id="skip">下一站</button><button id="quit" title="退出游览">${icon('close')}</button>`;
  $('#pause').onclick = () => {
    tour.paused = !tour.paused;
    if (tour.paused) anim = null;
    tourHint();
    requestDraw();
  };
  $('#skip').onclick = () => tourStep(1);
  $('#quit').onclick = () => setMode('orbit');
}
function startTour() {
  hidePanel();
  clearRoute();
  setMode('tour');
  tour = { i: -1, elapsed: 0, paused: false };
  tourStep(1);
}
function info() {
  const localFile=location.protocol==='file:';
  const base=localFile?'https://lewton-chenjun.github.io/hnist-campus-3d/':'./';
  const downloads=`<section class="offlineChoices"><h3>离线漫游</h3>
  <div class="downloadRow">
  <a id="singleDownload" download="HNIST.html" href="${localFile?location.href.split(/[?#]/)[0]:base+'index.html'}"><strong>单文件离线版 ↓</strong><small>HTML · 约 9 MB</small></a>
  <a id="fullDownload" download="HNIST-offline.zip" href="${base}HNIST-offline.zip"><strong>完整离线版 ↓</strong><small>ZIP · 解压后打开</small></a>
  </div>
  <p>单文件可直接打开，两版均支持离线漫游、取景和实景照片。完整版另含源码、素材和使用说明。720 云全景与 GitHub 反馈需要联网。</p></section>`;
  modal.className = '';
  modal.innerHTML = `<div class="title"><span>湖南理工大学 · 三维校园</span><button aria-label="关闭" class="close">${icon('close')}</button></div>${downloads}<h3>关于这个项目（说明）</h3><p>本项目是作者测试新模型一句话生成出来的业余小作品，用来打发额度、纯属图一乐。场景与代码主要由 GPT 基于公开地图和网络资料生成。所参考的街景、平面图及公开照片大多年代较早，可能与校区如今的实际建筑外观存在出入。此外，模型中仍难免存在部分穿模 Bug、细节偏差或缺少一手实景核实的地方，仅供线上云逛娱乐，请勿作为精确测绘或实地导航依据。</p><h3>欢迎纠错</h3><p>如果你也是湖理校友或在校生，逛的时候发现了明显的穿模、漏楼，或者手头有 <a href="https://github.com/lewton-chenjun/hnist-campus-3d/blob/main/docs/views.md" target="_blank" rel="noopener noreferrer">待补机位 ↗</a> 的近照，欢迎直接 <a href="https://github.com/lewton-chenjun/hnist-campus-3d/issues/new?template=correction.yml" target="_blank" rel="noopener noreferrer">提交校对 Issue ↗</a> 反馈（等下次测试中转站时继续处理）。</p><h3>视角与移动</h3><p>拖动旋转，右键拖动平移，滚轮或双指缩放。点击建筑或标签查看地点。点击左下角地图定位，用校区菜单切换全校、南院、东院和北院。</p><p>按 / 搜索，WASD 或方向键移动，Shift 加速。飞行时按空格上升、C 下降。触摸屏使用摇杆移动。Esc 关闭面板或退出漫游，H 回到南院。</p><h3>天气与取景</h3><p>右上角的天气菜单可选择时段、雨天、大风、湖雾，或暂停行人、车辆与天气动画。冬季有积雪，选雨天可将飘雪切换为降雨。进入取景后可更换机位、画幅、视角和季节，点击拍照保存无界面的 PNG。按 Esc 退出取景。</p><h3>实景参考</h3><button class="secondary" id="snowRef">查看校园雪景实拍</button><p>覆盖南院、东院和北院部分区域，供校园展示和虚拟漫游使用。</p><ul>${views
    .slice(1)
    .map(
      (v, i) =>
        `<li><a href="${v}" target="_blank" rel="noopener noreferrer">720 云 · ${titles[i + 1]} ↗</a></li>`,
    )
    .join(
      '',
    )}</ul><p class="sub">Three.js r160 · 交互参考 <a target="_blank" rel="noopener noreferrer" href="https://github.com/zhangdedao/bjut-pingleyuan-3d">bjut-pingleyuan-3d ↗</a></p><div class="actions"><button class="secondary" id="gallery">查看航拍</button><button class="primary" id="ownView">保存取景链接</button></div>`;
  modal.showModal();
  modal.scrollTop=0;
  modal.querySelector('.close').onclick = () => modal.close();
  $('#gallery').onclick = () => photo(190);
  $('#ownView').onclick = () => copyView($('#ownView'));
}
// Mouse, pen, multi-touch, keyboard and on-screen controls.
function interrupt() {
  if (mode === 'tour') setMode('orbit');
  anim = null;
}
function zoom(f) {
  interrupt();
  if (mode === 'orbit') orbit(0, 0, f);
  else if (mode === 'fly') {
    eye.y = clamp(eye.y * f, Math.max(ground(eye.x, eye.z), 0) + 2, 900);
    look();
  } else travelStep(f < 1 ? 1 : -1);
  requestDraw();
}
function travelStep(sign) {
  let prev = stickY;
  stickY = sign;
  travel(0.2);
  stickY = prev;
}
function pan(dx, dy) {
  const a = Math.atan2(aim.z - eye.z, aim.x - eye.x),
    k = (eye.distanceTo(aim) * 0.91) / innerHeight;
  translate((Math.sin(a) * dx + Math.cos(a) * dy) * k, (-Math.cos(a) * dx + Math.sin(a) * dy) * k);
}
let drag = false;
world.oncontextmenu = (e) => e.preventDefault();
world.onwheel = (e) => {
  e.preventDefault();
  zoom(Math.exp(clamp(e.deltaY, -180, 180) * 0.00155));
};
world.onpointerdown = (e) => {
  interrupt();
  world.setPointerCapture(e.pointerId);
  fingers.set(e.pointerId, { x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, which: e.button });
  drag = fingers.size > 1;
};
world.onpointermove = (e) => {
  let p = fingers.get(e.pointerId);
  if (!p) return;
  let dx = e.clientX - p.x,
    dy = e.clientY - p.y;
  if (Math.hypot(e.clientX - p.x0, e.clientY - p.y0) > 4) drag = true;
  if (drag) {
    if (mode === 'orbit') {
      if (fingers.size === 2) {
        let q = Array.from(fingers.values()).find((v) => v !== p),
          before = Math.hypot(p.x - q.x, p.y - q.y),
          after = Math.hypot(e.clientX - q.x, e.clientY - q.y);
        if (after > 1 && before > 1) {
          orbit(0, 0, before / after);
          pan(dx / 2, dy / 2);
        }
      } else if (p.which !== 0 || e.shiftKey) pan(dx, dy);
      else orbit(-dx * 0.005, -dy * 0.0045);
    } else {
      yaw += dx * 0.0042;
      pitch = clamp(pitch - dy * 0.0042, -1.48, 1.48);
      look();
    }
    requestDraw();
  }
  p.x = e.clientX;
  p.y = e.clientY;
};
world.onpointercancel = world.onlostpointercapture = (e) => fingers.delete(e.pointerId);
world.onpointerup = (e) => {
  fingers.delete(e.pointerId);
  if (framing || drag || e.button !== 0 || mode !== 'orbit') return;
  ray.setFromCamera({ x: (2 * e.clientX) / innerWidth - 1, y: 1 - (2 * e.clientY) / innerHeight }, camera);
  let hit = ray.intersectObjects(targets, false)[0],
    id = hit?.object.userData.place || hit?.object.userData.ids?.[hit.faceIndex];
  const lib = ray.ray.intersectBox(new T.Box3(new V(335, 18, 450), new V(389, 68, 501)), new V());
  if (lib && (!hit || eye.distanceTo(lib) < hit.distance)) id = 'library';
  if (id) detail(id);
  else hidePanel();
};
const stick = $('#stick');
stick.onpointerdown = (e) => {
  stick.setPointerCapture(e.pointerId);
  stick.onpointermove(e);
};
stick.onpointermove = (e) => {
  if (!stick.hasPointerCapture(e.pointerId)) return;
  let b = stick.getBoundingClientRect(),
    x = e.clientX - b.x - b.width / 2,
    y = e.clientY - b.y - b.height / 2,
    r = Math.max(Math.hypot(x, y), 34);
  stickX = x / r;
  stickY = -y / r;
  stick.firstElementChild.style.transform = `translate(${stickX * 32}px,${-stickY * 32}px)`;
  requestDraw();
};
stick.onpointercancel =
  stick.onlostpointercapture =
  stick.onpointerup =
    () => {
      stickX = stickY = 0;
      stick.firstElementChild.style.transform = '';
    };
$$('[data-key]').forEach((b) => {
  b.onpointerdown = (e) => {
    b.setPointerCapture(e.pointerId);
    keys[b.dataset.key] = true;
    requestDraw();
  };
  b.onlostpointercapture = b.onpointerup = b.onpointercancel = () => (keys[b.dataset.key] = false);
});
window.addEventListener('keydown', (e) => {
  if (modal.open || e.altKey || e.metaKey || e.ctrlKey) return;
  if (framing && e.code === 'Escape') {
    toggleFinder(false);
    return;
  }
  if (e.code === 'Escape') {
    if (!options.hidden || !$('#regions').hidden) {
      options.hidden = $('#regions').hidden = true;
    } else if (!panel.hidden) hidePanel();
    else setMode('orbit');
    return;
  }
  if (/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return;
  if (e.code === 'Space' && mode === 'tour') {
    e.preventDefault();
    if (!e.repeat) $('#pause').click();
    return;
  }
  if (framing && ['KeyH', 'Slash'].includes(e.code)) return;
  if (e.code === 'Slash') {
    e.preventDefault();
    directory();
    return;
  }
  if (e.code === 'KeyH') {
    changeView('南院');
    return;
  }
  if (/^(Key[WASDC]|Arrow(Left|Right|Up|Down)|Space|Shift(Left|Right))$/.test(e.code)) {
    e.preventDefault();
    if (mode === 'tour') setMode('orbit');
    anim = null;
    keys[e.code] = true;
    requestDraw();
  }
});
window.addEventListener('keyup', (e) => delete keys[e.code]);
window.addEventListener('blur', () => {
  for (let k in keys) delete keys[k];
  fingers.clear();
  stickX = stickY = 0;
});
map.onclick = (e) => {
  let b = map.getBoundingClientRect(),
    x = mapView.x + (((e.clientX - b.x) / b.width - 0.5) * 400) / mapView.s,
    z = mapView.z + (((e.clientY - b.y) / b.height - 0.5) * 304) / mapView.s;
  x = clamp(x, -490, 1100);
  z = clamp(z, -1270, 920);
  setMode('orbit');
  selected = '';
  viewpoint([x + 267, 264, z + 114, x, ground(x, z), z], 730);
};
$('#region').onclick = () => {
  let el = $('#regions');
  el.hidden = !el.hidden;
  el.innerHTML = Object.keys(presets)
    .map((k) => `<button>${k}${$('#regName').textContent === k ? icon('check') : ''}</button>`)
    .join('');
  $$('#regions button').forEach((b) => (b.onclick = () => changeView(b.textContent)));
};
$('#day').onclick = () => setTime(night ? 'day' : 'night');
function menu(key, items, action) {
  const hide = !options.hidden && options.dataset.key === key;
  options.hidden = hide;
  options.dataset.key = key;
  if (hide) return;
  options.innerHTML = items
    .map(([name, checked]) => `<button>${name}${checked ? icon('check') : ''}</button>`)
    .join('');
  $$('#options button').forEach(
    (b, i) =>
      (b.onclick = () => {
        options.hidden = true;
        action(i);
        requestDraw();
      }),
  );
}
const seasons = ['春季', '夏季', '秋季', '冬季'];
const seasonKeys = ['spring', 'summer', 'autumn', 'winter'];
$('#seasons').onclick = () =>
  menu(
    'seasons',
    seasons.map((s, i) => [s, i === quarter]),
    setQuarter,
  );
$('#layers').onclick = () =>
  menu(
    'layers',
    [
      ['地点标签', labels],
      ['校园航拍相册', false],
      ['关于项目与使用说明', false],
    ],
    (i) => {
      if (i === 0) labels = !labels;
      else if (i === 1) photo(190);
      else info();
    },
  );
document.addEventListener('pointerdown', (e) => {
  if (!e.target.closest('#options,#seasons,#layers,#weather')) options.hidden = true;
  if (!e.target.closest('#regions,#region')) $('#regions').hidden = true;
});
$('#screen').onclick = async () => {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  } catch {
    toast('当前浏览器限制全屏，可尝试按 F11');
  }
};
$('#shot').onclick = () => saveImage(false);
$('#aboutCampus').onclick = $('#help').onclick = info;
$('#search').onclick = () => {
  query = '';
  filter = '全部';
  directory();
};
$('#navigate').onclick = navigation;
$('#plus').onclick = () => zoom(0.8);
$('#minus').onclick = () => zoom(1.25);
$('#home').onclick = $('#brand').onclick = () => {
  clearRoute();
  changeView('南院');
};
$('#compass').onclick = () => {
  interrupt();
  if (mode === 'orbit') {
    const d = eye.distanceTo(aim);
    viewpoint([aim.x, aim.y + d * 0.9, aim.z + d * 0.436, ...aim.toArray()], 630);
  } else {
    yaw = -PI / 2;
    look();
    requestDraw();
  }
};
$$('[data-mode]').forEach(
  (b) =>
    (b.onclick = () => {
      if (b.dataset.mode === 'tour') {
        if (mode === 'tour') setMode('orbit');
        else startTour();
      } else setMode(b.dataset.mode);
    }),
);
modal.addEventListener('click', (e) => {
  if (e.target.id === 'snowRef') photo('snow');
});
modal.onclick = (e) => {
  if (
    e.target === modal &&
    (e.clientX < modal.getBoundingClientRect().left ||
      e.clientX > modal.getBoundingClientRect().right ||
      e.clientY < modal.getBoundingClientRect().top ||
      e.clientY > modal.getBoundingClientRect().bottom)
  )
    modal.close();
};

if(new URLSearchParams(location.search).get('downloads')==='1')info();
