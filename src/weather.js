// All season effects share uniforms. Day/night and season are independent.
function createWeather() {
  const snow = new T.BufferGeometry(),
    p = [];
  for (let i = 0; i < 7200; i++) p.push(rand() * 110, rand() * 78, rand() * 110);
  snow.setAttribute('position', new T.Float32BufferAttribute(p, 3));
  const clock = air.clock,
    light = { value: 1 };
  const flakes = new T.Points(
    snow,
    new T.ShaderMaterial({
      uniforms: { clock, light, wind: air.wind },
      transparent: true,
      depthWrite: false,
      vertexShader: `uniform float clock,wind;varying float alpha;
    void main(){
      float s=fract(position.x*2.19+position.z*3.49);
      vec3 extent=vec3(110.,78.,110.);
      vec3 drift=vec3(clock*(.26+wind*3.2)+sin(clock*.72+position.y)*.57,-clock*(1.55+s*1.85),clock*.36);
      vec3 delta=mod(position+drift-cameraPosition+extent*.5,extent)-extent*.5;
      vec4 eye=viewMatrix*vec4(cameraPosition+delta,1.);
      gl_Position=projectionMatrix*eye;
      float dist=length(delta);alpha=smoothstep(1.,5.,dist)*(1.-smoothstep(23.,51.,dist))*(.56+.44*s);
      gl_PointSize=clamp((32.+64.*s)/max(.1,-eye.z),1.25,6.5);
    }`,
      fragmentShader: `uniform float light;varying float alpha;
    void main(){float r=length(gl_PointCoord-.5);gl_FragColor=vec4(vec3(.94,.975,1.)*light,alpha*(1.-smoothstep(.16,.5,r)));}`,
    }),
  );
  flakes.frustumCulled = false;
  flakes.visible = false;
  flakes.renderOrder = 10;
  scene.add(flakes);
  // Snow gathers on horizontal roof faces and the upper facets of each crown.
  const visited = new Set();
  scene.traverse((o) => {
    const mat = o.material;
    if (!mat?.isMeshLambertMaterial || mat.userData.ownsSeasonShader || visited.has(mat) || mat === landMat || mat === glass || mat.map)
      return;
    visited.add(mat);
    mat.onBeforeCompile = (shader) => {
      shader.uniforms.quarter = seasonValue;
      shader.vertexShader =
        'varying float upFacing;\n' +
        shader.vertexShader.replace(
          '#include <defaultnormal_vertex>',
          `#include <defaultnormal_vertex>
        upFacing=inverseTransformDirection(transformedNormal,viewMatrix).y;`,
        );
      shader.fragmentShader =
        'uniform float quarter; varying float upFacing;\n' +
        shader.fragmentShader.replace(
          '#include <color_fragment>',
          `#include <color_fragment>
      if(quarter>2.5){
        float up=upFacing;
        #ifdef DOUBLE_SIDED
          up=abs(up);
        #endif
        float amount=smoothstep(.09,.8,up);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.875,.919,.975),amount*.96);
      }`,
        );
    };
  });
  return {
    ...squalls(),
    mode: 'clear',
    minutes: 600,
    dusk: false,
    fog: 1,
    flakes,
    clock,
    light,
    reduced: matchMedia('(prefers-reduced-motion: reduce)'),
  };
}

function skyShader() {
  return `varying vec3 dir;uniform vec3 horizon,zenith,solar;uniform float clock,wind,rain,dusk,dark;
float noise1(vec2 i){return fract(sin(dot(mod(i,256.),vec2(37.1,93.71)))*43295.44);}
float cloud(vec2 p){vec2 i=floor(p),t=fract(p);t=t*t*(3.-2.*t);return mix(mix(noise1(i),noise1(i+vec2(1,0)),t.x),mix(noise1(i+vec2(0,1)),noise1(i+1.),t.x),t.y);}
void main(){vec3 d=normalize(dir);float h=max(d.y,0.);
 vec3 col=mix(horizon,zenith,pow(h,.63));
 float s=max(dot(solar,d),0.);
 vec2 uv=d.xz/(.095+h)*vec2(1.34,2.36)-vec2(clock*(.004+wind*.026),0.);
 float density=.53*cloud(uv)+.26*cloud(uv*2.4)+.15*cloud(uv*4.9)+.06*cloud(uv*11.);
 float veil=smoothstep(.51-rain*.28,.77-rain*.13,density)*smoothstep(.012,.14,h);
 vec3 vapor=mix(vec3(.97,.987,1.),vec3(.985,.444,.245),dusk);
 vapor=mix(vapor,vec3(.155,.203,.258),rain)*mix(1.,.053,dark);
 col=mix(col,vapor,veil*(.6+rain*.28));
 col+=(1.-rain*.96)*(1.-dark)*(dusk*vec3(1.,.35,.082)*(.5*pow(s,12.)+1.7*pow(s,290.))+vec3(1.,.88,.55)*(smoothstep(.99982,.9999,s)*1.7+.32*pow(s,90.)));
 col+=dark*smoothstep(.998,1.,noise1(floor(d.xz/(.12+h)*330.)))*smoothstep(.07,.25,h)*.43*(1.-rain);
 gl_FragColor=vec4(col,1.);
 #include <colorspace_fragment>
}`;
}
// Rain streaks and wind-borne leaves wrap around the camera in world metres.
function squalls() {
  const points = [],
    end = [];
  for (let i = 0; i < 4900; i++) {
    const x = rand() * 75,
      y = rand() * 62,
      z = rand() * 75;
    points.push(x, y, z, x, y, z);
    end.push(0, 1);
  }
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(points, 3));
  g.setAttribute('tip', new T.Float32BufferAttribute(end, 1));
  const material = (windy) =>
    new T.ShaderMaterial({
      uniforms: { ...air, season: seasonValue },
      transparent: true,
      depthWrite: false,
      vertexShader: `uniform float clock;attribute float tip;varying float a;varying float seed;
 void main(){seed=fract(position.x*1.31+position.z*3.37);
 vec3 box=vec3(75.,62.,75.);
 vec3 shift=${windy ? 'vec3(clock*(6.2+seed*5.),sin(clock*2.+position.x)*1.2-clock*1.9,clock*1.45)' : 'vec3(clock*3.4,-clock*(13.+seed*6.),clock*.7)'};
 vec3 delta=mod(position+shift-cameraPosition+box*.5,box)-box*.5;
 float dist=length(delta);
 a=smoothstep(1.,4.,dist)*(1.-smoothstep(20.,38.,dist))*(.36+seed*.59);
 ${windy ? 'a*=1.-smoothstep(15.,65.,cameraPosition.y+delta.y);' : 'delta+=vec3(.112,-.62,.018)*tip;a*=.24+.54*tip;'}
 vec4 v=viewMatrix*vec4(cameraPosition+delta,1.);gl_Position=projectionMatrix*v;
 gl_PointSize=clamp((43.+seed*95.)/max(.1,-v.z),1.3,13.);}`,
      fragmentShader: `uniform float season,clock,dark;varying float a;varying float seed;
 void main(){vec3 c=vec3(.773,.887,1.);
 ${
   windy
     ? `vec2 p=gl_PointCoord-.5;float t=clock*5.+seed*30.;vec2 v=mat2(cos(t),sin(t),-sin(t),cos(t))*p;if(length(v*vec2(1.,2.3))>.48)discard;
 c=season>1.5?vec3(1.,.51,.14):mix(vec3(.39,.59,.17),vec3(.7,.82,.29),seed);`
     : ''
 }
 gl_FragColor=vec4(c*(1.-dark*.46),a);}`,
    });
  const drops = new T.LineSegments(g, material(false)),
    leafGeo = g.clone();
  leafGeo.setDrawRange(0, 1280);
  const gust = new T.Points(leafGeo, material(true));
  for (const o of [drops, gust]) {
    o.renderOrder = 11;
    o.frustumCulled = false;
    o.visible = false;
    scene.add(o);
  }
  return { drops, gust };
}
function applyWeather() {
  const rainy = weather.mode === 'rain', windy = weather.mode === 'wind', mist = weather.mode === 'mist',
    dark = air.dark.value, dusk = air.dusk.value;
  air.rain.value = +rainy;
  air.wind.value = windy ? 1.48 : rainy ? 0.56 : 0.14;
  weather.drops.visible = rainy;
  weather.gust.visible = windy && seasonValue.value !== 3;
  weather.flakes.visible = seasonValue.value === 3 && !rainy;
  weather.fog = mist ? 4.6 : rainy ? 2.32 : windy ? 1.2 : 1;
  const skyTop = sky.material.uniforms.zenith.value, pond = lake.material.uniforms.tone.value;
  if (rainy || mist) {
    const fog = new T.Color(mist ? 0xd7e3de : 0x93a8bc).lerp(new T.Color(0x21314a), dark);
    skyTop.lerp(new T.Color(mist ? 0xb3c6c8 : 0x394d63).lerp(new T.Color(0x07101e), dark), 0.93-0.37*dusk);
    scene.fog.color.lerp(fog, 0.96-0.49*dusk);
    sun.intensity *= rainy ? 0.19 : 0.42;
    hemi.intensity *= rainy ? 0.77 : 0.95;
    pond.lerp(fog, 0.49);
    buildWaterfront.tone.value.lerp(fog, 0.44);
  } else if (windy) {
    skyTop.lerp(new T.Color('#3976aa'),(1-dark)*(1-dusk));
    pond.lerp(new T.Color('#397e91'),(1-dark)*(1-dusk));
  }
}
