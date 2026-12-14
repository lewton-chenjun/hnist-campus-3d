// Both toolbars drive the same clock, weather and lighting. No network service is needed.
const dayNames = { day: '白天', dusk: '黄昏', night: '夜晚' },
  weatherNames = { clear: '晴天', rain: '雨天', wind: '大风', mist: '湖雾' },
  ratios = { full: '原屏', '16:9': '16:9', '4:3': '4:3', '1:1': '1:1', '9:16': '9:16' },
  destinations = [
    'lotus',
    'pavilion',
    'lake',
    'hospital',
    'gym',
    'arena',
    'hill',
    'plaza',
    'forecourt',
    'library',
    'gate',
    'field',
    't18',
    'lab',
    'stage',
    'cross',
    'hope',
    'north',
    'eastfield',
    'island',
  ],
  photos = {
    apartments: ['21–23号学生公寓', [47,110,525,0,14,710]],
    hopeRoads: ['希望门路网', [448,232,-732,447,0,-732]],
    eastParking: ['东院教学楼停车场', [504,141,-549,504,0,-554]],
    libraryParking: ['图书馆停车场', [462,161,393,462,0,394]],
    terrace: ['东南角露台', [491,93,-131,491,2,-132]],
    willows: ['南湖柳岸', [315,5.8,3,337,6.7,9]],
    goal: ['球门近景', [-70, 10, 263, -81, 8, 274]],
    sunset: ['湖上落日', [290, 6, 18, 202, 9, -30]],
  };
const timeKey = () => (night ? 'night' : weather.dusk ? 'dusk' : 'day');
function clockLabel() {
  return [Math.floor(weather.minutes / 60), weather.minutes % 60].map(n => String(n).padStart(2, '0')).join(':');
}
function mountClock(parent) {
  const bar = document.createElement('div');
  bar.className = 'solarClock';
  bar.innerHTML = `<input type="time" step="60" aria-label="北京时间"><input type="range" min="0" max="1439" step="1" aria-label="全天日照">`;
  bar.firstChild.onchange = e => setTime(e.target.value || clockLabel());
  bar.lastChild.oninput = e => setTime(Number(e.target.value));
  parent.append(bar);
}
mountClock($('#frameTime').parentElement.parentElement);
function fillSelect(id, choices) {
  for (const [key, label] of Object.entries(choices)) $(id).add(new Option(label, key));
}
fillSelect('#frameSeason', Object.fromEntries(seasonKeys.map((k, i) => [k, seasons[i]])));
fillSelect('#frameTime', dayNames);
fillSelect('#frameWeather', weatherNames);
fillSelect('#ratioChoice', ratios);
fillSelect('#sceneChoice', {
  '': '当前机位',
  ...Object.fromEntries(destinations.map((id) => [id, catalog[id].name])),
  ...Object.fromEntries(Object.entries(photos).map(([k, v]) => [k, v[0]])),
});
function syncEnvironment() {
  night = air.dark.value > 0.5;
  for (const bar of $$('.solarClock')) {
    bar.firstChild.value = clockLabel();
    bar.lastChild.value = weather.minutes;
    bar.lastChild.setAttribute('aria-valuetext',clockLabel());
  }
  const label = weather.mode === 'clear' && quarter === 3 ? '飘雪' : weatherNames[weather.mode];
  $('#day').innerHTML = icon(night ? 'moon' : weather.dusk ? 'dusk' : 'sun');
  $('#day').title = `${dayNames[timeKey()]} · 切换昼夜`;
  $('#seasons').innerHTML = icon('leaf') + seasons[quarter];
  $('#weather').innerHTML = icon(weather.mode === 'clear' ? 'cloud' : weather.mode) + label + `<span class="timeReadout">${clockLabel()}</span>`;
  $('#weather').setAttribute('aria-label', `${label} · 天气、时段与动态`);
  $('#frameTime').value = timeKey();
  $('#frameSeason').value = seasonKeys[quarter];
  $('#frameWeather').value = weather.mode;
  $('#frameWeather').options[0].text = quarter === 3 ? '飘雪' : '晴天';
  $('#freeze').innerHTML = icon(motion ? 'pause' : 'play');
  $('#freeze').title = motion ? '暂停动态' : '恢复动态';
  $('#freeze').setAttribute('aria-label', $('#freeze').title);
  if (!options.hidden && options.dataset.key === 'weather') updateWeatherChoices();
  requestDraw();
}
function setQuarter(i) {
  quarter = i;
  season(i);
  syncEnvironment();
}
function setTime(t) {
  const match = /^(\d|[01]\d|2[0-3]):([0-5]\d)$/.exec(t);
  weather.minutes = typeof t === 'number' ? clamp(Math.round(t),0,1439) : match ? Number(match[1])*60 + Number(match[2]) : t === 'night' ? 1230 : t === 'dusk' ? eveningMinutes() : 600;
  lighting();
  syncEnvironment();
}
function setWeather(key) {
  weather.mode = key;
  lighting();
  syncEnvironment();
}
function toggleMotion() {
  manualMotion = true;
  motion = !motion;
  previous = performance.now();
  syncEnvironment();
}
function updateWeatherChoices() {
  for (const btn of $$('#options [data-setting]')) {
    const active = btn.value === (btn.dataset.setting === 'time' ? timeKey() : weather.mode);
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', String(active));
  }
  const btn = $('#motion');
  btn.innerHTML = `${icon(motion ? 'pause' : 'play')}${motion ? '暂停' : '恢复'}人车、树木与天气动画`;
  btn.setAttribute('aria-pressed', String(motion));
}
$('#weather').onclick = () => {
  if (!options.hidden && options.dataset.key === 'weather') {
    options.hidden = true;
    return;
  }
  const row = (key, obj) =>
    `<div class="envRow">${Object.entries(obj)
      .map(([v, label]) => `<button data-setting="${key}" value="${v}">${label}</button>`)
      .join('')}</div>`;
  options.dataset.key = 'weather';
  options.hidden = false;
  options.innerHTML = `<small>时段</small>${row('time', dayNames)}<small>天气</small>${row('weather', { ...weatherNames, clear: quarter === 3 ? '飘雪' : '晴天' })}<button id="motion"></button>`;
  mountClock(options);
  options.querySelector('.envRow').after(options.lastChild);
  syncEnvironment();
  for (const b of $$('#options [data-setting]'))
    b.onclick = () => (b.dataset.setting === 'time' ? setTime(b.value) : setWeather(b.value));
  $('#motion').onclick = toggleMotion;
  updateWeatherChoices();
};
$('#frameTime').onchange = (e) => setTime(e.target.value);
$('#frameSeason').onchange = (e) => setQuarter(seasonKeys.indexOf(e.target.value));
$('#frameWeather').onchange = (e) => setWeather(e.target.value);
$('#freeze').onclick = toggleMotion;

// Crop once in physical pixels. The overlay scales that same rectangle to CSS pixels.
function cropRect() {
  let width = world.width,
    height = world.height;
  const ratio = $('#ratioChoice').value;
  if (ratio !== 'full') {
    const [a, b] = ratio.split(':').map(Number),
      units = Math.floor(Math.min(width / a, height / b));
    if (units) {
      width = a * units;
      height = b * units;
    }
  }
  return [Math.floor((world.width - width) / 2), Math.floor((world.height - height) / 2), width, height];
}
function updateCrop() {
  if (!framing) return;
  const [x, y, w, h] = cropRect();
  Object.assign($('#crop').style, {
    left: `${(100 * x) / world.width}%`,
    top: `${(100 * y) / world.height}%`,
    width: `${(100 * w) / world.width}%`,
    height: `${(100 * h) / world.height}%`,
  });
  $('#capture').title = `下载照片 ${w} × ${h} PNG`;
}
function setLens(fov) {
  camera.fov = clamp(Math.round(fov), 18, 78);
  camera.updateProjectionMatrix();
  $('#lens').value = camera.fov;
  $('#degrees').value = camera.fov + '°';
  requestDraw();
}
let priorLayers;
function toggleFinder(show) {
  if (framing === show) return;
  framing = show;
  options.hidden = $('#regions').hidden = true;
  $('#finder').hidden = !show;
  document.body.classList.toggle('framing', show);
  if (show) {
    interrupt();
    hidePanel();
    priorLayers = routeLayer.visible;
    routeLayer.visible = false;
    if (camera.view?.enabled) camera.clearViewOffset();
    $('#sceneChoice').value = '';
    updateCrop();
    setLens(camera.fov);
    syncEnvironment();
    $('#sceneChoice').focus({ preventScroll: true });
  } else {
    routeLayer.visible = priorLayers;
    setLens(47);
    $('#frameView').focus({ preventScroll: true });
  }
  requestDraw();
}
$('#sceneChoice').onchange = (e) => {
  const id = e.target.value;
  if (!id) return;
  setMode('orbit');
  selected = catalog[id] ? id : '';
  if (id === 'sunset') setTime('dusk');
  viewpoint(photos[id]?.[1] || siteView(id), 0);
  $('#sceneChoice').value = '';
};
$('#ratioChoice').onchange = updateCrop;
window.addEventListener('resize', updateCrop);
$('#gridToggle').onclick = (e) => {
  const g = $('#thirds');
  g.hidden = !g.hidden;
  e.currentTarget.setAttribute('aria-pressed', String(!g.hidden));
};
$('#lens').oninput = (e) => setLens(+e.target.value);
$('#frameView').onclick = () => toggleFinder(true);
$('#exitFrame').onclick = () => toggleFinder(false);
$('#capture').onclick = () => saveImage(true);
$('#copyFrame').onclick = () => copyView();
function saveImage(crop) {
  // Draw immediately before reading back the WebGL buffer, including on a paused frame.
  camera.position.copy(eye);
  camera.lookAt(aim);
  camera.updateMatrixWorld();
  renderScene();
  let image = world;
  if (crop) {
    const [x, y, w, h] = cropRect();
    image = document.createElement('canvas');
    image.width = w;
    image.height = h;
    image.getContext('2d').drawImage(world, x, y, w, h, 0, 0, w, h);
  }
  const name = `湖南理工大学-${catalog[selected]?.name || '校园'}-${seasons[quarter]}-${dayNames[timeKey()]}.png`;
  image.toBlob((blob) => {
    if (!blob) {
      toast('照片生成失败，请稍后重试');
      return;
    }
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 3000);
  }, 'image/png');
}
function currentViewURL() {
  const link = new URL(location.href),
    q = link.searchParams;
  q.set('camera', [...eye.toArray(), ...aim.toArray()].map((v) => v.toFixed(3)).join(','));
  q.set('season', seasonKeys[quarter]);
  q.set('time', clockLabel());
  q.set('weather', weather.mode);
  q.set('motion', +motion);
  q.set('fov', camera.fov);
  q.set('at', air.clock.value.toFixed(3));
  if (framing) q.set('frame', $('#ratioChoice').value);
  else q.delete('frame');
  return link.href;
}
async function copyView(button) {
  const url = currentViewURL();
  try {
    await navigator.clipboard.writeText(url);
    if (button) button.textContent = '已复制取景链接';
    else toast('已复制取景链接');
  } catch {
    prompt('复制当前取景地址', url);
  }
}
const requestedWeather = urlArgs.get('weather'),
  requestedSeason = seasonKeys.indexOf(urlArgs.get('season'));
weather.mode = Object.hasOwn(weatherNames, requestedWeather) ? requestedWeather : 'clear';
air.clock.value = clamp(Number(urlArgs.get('at')) || 0, 0, 86400);
setQuarter(requestedSeason < 0 ? 1 : requestedSeason);
setTime(urlArgs.get('time') || (requestedWeather === 'dusk' ? 'dusk' : 'day'));
setLens(Number(urlArgs.get('fov')) || 47);
if (urlArgs.has('frame')) {
  const ratio = urlArgs.get('frame');
  $('#ratioChoice').value = Object.hasOwn(ratios, ratio) ? ratio : 'full';
  toggleFinder(true);
}
