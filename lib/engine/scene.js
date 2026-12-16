/* 3D-сцена (Three.js): неонова сітка, каркасні монолітi, частинки, камера прив’язана до прокрутки */
(function(){
'use strict';

var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
var root = document.documentElement;
var S = { fx: !reduce, target: 0, prog: 0, mx: 0, my: 0, sx: 0, sy: 0, L: 520, intro: reduce ? 1 : 0, docH: 1, T: 0 };
var hasGL = typeof THREE !== 'undefined';
var secs = [], nodes = [];
var renderer, scene, cam, floorMat, ceilMat, partMat, v3, last = 0, running = false;
var rz, rs, rbar, lastZ = -1, lastName = '';
/* слабкі пристрої: менше частинок, нижча роздільність, без згладжування */
var lowPower = innerWidth < 760 || (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4) || (navigator.deviceMemory && navigator.deviceMemory <= 4);

function secTop(el){ return el.getBoundingClientRect().top + window.scrollY; }

/* ---------- побудова сцени ---------- */
function initScene(){
  var canvas = document.getElementById('gl');
  try { renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: !lowPower, powerPreference: 'high-performance' }); }
  catch (e) { hasGL = false; root.classList.add('nogl'); return; }

  var BG = 0x070913, CY = 0x35d0ff, HOT = 0xff5a2c;
  scene = new THREE.Scene();
  scene.background = new THREE.Color(BG);
  scene.fog = new THREE.FogExp2(BG, 0.013);
  cam = new THREE.PerspectiveCamera(62, 1, 0.1, 900);

  var gridVS = 'varying vec3 vW; void main(){ vec4 w = modelMatrix*vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }';
  var gridFS = [
    'uniform float uTime; uniform float uI; uniform vec3 uCyan; uniform vec3 uHot; varying vec3 vW;',
    'float grid(vec2 p,float s,float w){ vec2 q=p/s; vec2 d=abs(fract(q-.5)-.5)/max(fwidth(q),vec2(.0001)); return 1.-min(min(d.x,d.y)/w,1.); }',
    'void main(){',
    '  float dist = distance(vW.xz, cameraPosition.xz);',
    '  float fade = exp(-dist*.017);',
    '  float g1 = grid(vW.xz,3.,1.2); float g2 = grid(vW.xz,15.,1.6);',
    '  float lane = exp(-abs(vW.x)*.2);',
    '  float t = fract(-vW.z/110. - uTime*.07);',
    '  float band = smoothstep(0.,.015,t)*(1.-smoothstep(.015,.09,t));',
    '  vec3 c = uCyan*(g1*.5+g2*1.1)*(.4+lane*.9) + uHot*g2*band*2.2 + uHot*g1*band*.6;',
    '  gl_FragColor = vec4(c*fade*uI, 1.0);',
    '}'
  ].join('\n');
  function gridMat(i){
    return new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, extensions: { derivatives: true },
      uniforms: { uTime: { value: 0 }, uI: { value: i }, uCyan: { value: new THREE.Color(CY) }, uHot: { value: new THREE.Color(HOT) } }, vertexShader: gridVS, fragmentShader: gridFS });
  }
  floorMat = gridMat(1.0); ceilMat = gridMat(0.32);
  var planeLen = S.L + 300;
  var pg = new THREE.PlaneGeometry(240, planeLen); pg.rotateX(-Math.PI / 2);
  var mid = -(S.L / 2 + 20);
  var floor = new THREE.Mesh(pg, floorMat); floor.position.set(0, -4, mid); scene.add(floor);
  var ceil = new THREE.Mesh(pg, ceilMat); ceil.position.set(0, 14, mid); scene.add(ceil);

  /* кільця тунелю дають відчуття швидкості */
  var a = [], b = [], rings = Math.ceil((S.L + 140) / 14);
  for (var i = 0; i <= rings; i++){
    var z = -i * 14 + 10, arr = (i % 6 === 0) ? b : a;
    arr.push(-18,-4,z, -18,14,z, 18,-4,z, 18,14,z, -18,14,z, 18,14,z, -18,-4,z, 18,-4,z);
  }
  function lines(arr, color, op){
    var g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(arr, 3));
    return new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: color, transparent: true, opacity: op }));
  }
  scene.add(lines(a, CY, 0.32)); scene.add(lines(b, HOT, 0.7));

  /* частинки */
  var N = lowPower ? 500 : 1500;
  var pos = new Float32Array(N * 3), seed = new Float32Array(N);
  for (var k = 0; k < N; k++){ pos[k*3] = (Math.random() - .5) * 60; pos[k*3+1] = Math.random() * 18 - 4; pos[k*3+2] = Math.random() * -(S.L + 60) + 25; seed[k] = Math.random(); }
  var pgeo = new THREE.BufferGeometry();
  pgeo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); pgeo.setAttribute('aS', new THREE.BufferAttribute(seed, 1));
  partMat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { uTime: { value: 0 }, uPx: { value: 1 }, uCol: { value: new THREE.Color(CY) }, uHot: { value: new THREE.Color(HOT) } },
    vertexShader: 'attribute float aS; uniform float uTime; uniform float uPx; varying float vA; varying float vS; void main(){ vec3 p=position; p.y = mod(p.y+4.-uTime*(.8+aS*1.8),18.)-4.; vec4 mv = viewMatrix*modelMatrix*vec4(p,1.); gl_Position = projectionMatrix*mv; gl_PointSize = (1.6+aS*2.6)*uPx*(55./max(-mv.z,1.)); vA = clamp(1.-(-mv.z)/130.,0.,1.); vS = aS; }',
    fragmentShader: 'uniform vec3 uCol; uniform vec3 uHot; varying float vA; varying float vS; void main(){ float d=length(gl_PointCoord-.5); if(d>.5) discard; vec3 c = vS>.93 ? uHot : uCol; gl_FragColor = vec4(c,(1.-d*2.)*vA); }' });
  scene.add(new THREE.Points(pgeo, partMat));

  /* каркасні монолiти: по одному на кожну секцію з data-node */
  var KINDS = {
    oct:  function(){ return new THREE.OctahedronGeometry(3.6, 0); },
    ico:  function(){ return new THREE.IcosahedronGeometry(3.4, 1); },
    box:  function(){ return new THREE.BoxGeometry(4.6, 4.6, 4.6); },
    dod:  function(){ return new THREE.DodecahedronGeometry(3.5, 0); },
    tor:  function(){ return new THREE.TorusGeometry(3.2, .7, 8, 32); },
    tet:  function(){ return new THREE.TetrahedronGeometry(4, 0); },
    cyl:  function(){ return new THREE.CylinderGeometry(2.6, 2.6, 5.4, 6, 1); },
    gate: function(){ return new THREE.BoxGeometry(6, 11, .6); }
  };
  var tagsRoot = document.getElementById('tags');
  secs.forEach(function(el){
    var kind = el.getAttribute('data-node'); if (!kind || !KINDS[kind]) return;
    var geo = KINDS[kind]();
    var g = new THREE.Group();
    var outer = new THREE.LineSegments(new THREE.EdgesGeometry(geo), new THREE.LineBasicMaterial({ color: CY, transparent: true, opacity: .95 }));
    var fill = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: CY, transparent: true, opacity: .05, blending: THREE.AdditiveBlending, depthWrite: false }));
    var inner = new THREE.LineSegments(new THREE.EdgesGeometry(geo), new THREE.LineBasicMaterial({ color: HOT }));
    inner.scale.setScalar(.5);
    g.add(outer, fill, inner); scene.add(g);
    var tag = null;
    if (el.getAttribute('data-tag')){ tag = document.createElement('div'); tag.className = 'tag'; tag.textContent = el.getAttribute('data-tag'); tagsRoot.appendChild(tag); }
    nodes.push({ el: el, g: g, inner: inner, side: el.classList.contains('l') ? 1 : -1, tag: tag, phase: Math.random() * 6, p: 0 });
  });
}

/* ---------- розкладка та прокрутка ---------- */
function layout(){
  S.docH = root.scrollHeight;
  var max = Math.max(1, S.docH - innerHeight);
  var off = innerWidth < 760 ? 4.5 : 9.5;
  nodes.forEach(function(n){
    var p = Math.min(1, secTop(n.el) / max);
    n.p = p;
    n.g.position.set(n.side * off, 1.6, -p * S.L - 26);
  });
  onScroll();
}
function onScroll(){
  var max = Math.max(1, S.docH - innerHeight);
  S.target = Math.min(1, Math.max(0, window.scrollY / max));
  if (!hasGL){ S.prog = S.target; hud(); }
}
function resize(){
  if (hasGL){
    var w = innerWidth, h = innerHeight;
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, lowPower ? 1.25 : 2));
    renderer.setSize(w, h, false);
    cam.aspect = w / h; cam.updateProjectionMatrix();
    partMat.uniforms.uPx.value = renderer.getPixelRatio() * h / 900;
  }
  layout();
}

/* ---------- HUD: глибина, назва розділу, смужка прогресу ---------- */
function hud(){
  var z = Math.round(S.prog * S.L);
  if (z !== lastZ){ lastZ = z; rz.textContent = ('0000' + z).slice(-4); }
  rbar.style.transform = 'scaleY(' + S.prog.toFixed(4) + ')';
  var mid = window.scrollY + innerHeight * .5, name = '';
  for (var i = 0; i < secs.length; i++){
    var t = secTop(secs[i]);
    if (mid >= t && mid < t + secs[i].offsetHeight){ name = secs[i].getAttribute('data-name'); break; }
  }
  if (name && name !== lastName){ lastName = name; rs.textContent = name; }
}

/* ---------- головний цикл ---------- */
function frame(now){
  var dt = Math.min(.05, (now - last) / 1000); last = now;
  if (S.fx){ S.T += dt; if (S.intro < 1) S.intro = Math.min(1, S.intro + dt / 2.6); } else { S.intro = 1; }
  var ease = 1 - Math.pow(1 - S.intro, 3);
  S.prog += (S.target - S.prog) * (S.fx ? 1 - Math.exp(-dt * 5) : 1);
  S.sx += (S.mx - S.sx) * (S.fx ? 1 - Math.exp(-dt * 4) : 1);
  S.sy += (S.my - S.sy) * (S.fx ? 1 - Math.exp(-dt * 4) : 1);
  var par = S.fx ? 1 : 0;
  var z = -S.prog * S.L + (1 - ease) * 42;
  var x = Math.sin(S.prog * 9) * 1.8 * par + S.sx * 1.4 * par;
  var y = 1.6 + S.sy * .7 * par + Math.sin(S.prog * 14) * .15 * par;
  cam.position.set(x, y, z);
  cam.lookAt(x * .4 + S.sx * 2.2 * par, 1 + S.sy * 1.1 * par, z - 30);
  cam.rotateZ(Math.cos(S.prog * 9) * .035 * par - S.sx * .02 * par);
  floorMat.uniforms.uTime.value = ceilMat.uniforms.uTime.value = partMat.uniforms.uTime.value = S.T;
  floorMat.uniforms.uI.value = ease; ceilMat.uniforms.uI.value = .32 * ease;
  var w = innerWidth, h = innerHeight;
  nodes.forEach(function(n){
    if (S.fx){ n.g.rotation.y += dt * .35; n.inner.rotation.y -= dt * .8; n.inner.rotation.x += dt * .45; n.g.position.y = 1.6 + Math.sin(S.T * .8 + n.phase) * .5; }
    var d = Math.abs(n.g.position.z - z);
    var near = Math.max(0, 1 - Math.abs(d - 26) / 40);
    n.g.scale.setScalar(.85 + near * .25);
    if (n.tag){
      v3 = v3 || new THREE.Vector3();
      v3.copy(n.g.position); v3.y += 4.8; v3.project(cam);
      var vis = v3.z < 1 && d > 8 && d < 75 ? Math.min(1, (75 - d) / 25) : 0;
      n.tag.style.opacity = vis.toFixed(2);
      n.tag.style.transform = 'translate3d(' + ((v3.x * .5 + .5) * w - 60).toFixed(1) + 'px,' + ((-v3.y * .5 + .5) * h).toFixed(1) + 'px,0)';
    }
  });
  renderer.render(scene, cam);
  hud();
  requestAnimationFrame(frame);
}

/* ---------- публічні методи ---------- */
function flyTo(id){
  var el = document.getElementById(id); if (!el) return;
  var y = Math.max(0, Math.min(secTop(el), S.docH - innerHeight));
  if (reduce || !window.gsap){ window.scrollTo(0, y); return; }
  var o = { y: window.scrollY };
  gsap.to(o, { y: y, duration: 1.8, ease: 'power2.inOut', overwrite: true, onUpdate: function(){ window.scrollTo(0, o.y); } });
}

function setFx(on){
  S.fx = on;
  document.querySelectorAll('.js-fx').forEach(function(b){
    b.setAttribute('aria-pressed', String(on));
    b.textContent = I18N.get(on ? 'hud.fxOn' : 'hud.fxOff');
  });
}

/* після зміни мови: оновлює підписи над об'єктами й перераховує висоту сторінки */
function refreshLang(){
  nodes.forEach(function(n){ if (n.tag) n.tag.textContent = n.el.getAttribute('data-tag'); });
  setFx(S.fx);
  lastName = '';
  resize();
  if (window.ScrollTrigger) ScrollTrigger.refresh();
}

function init(){
  secs = [].slice.call(document.querySelectorAll('.sec'));
  rz = document.getElementById('rz'); rs = document.getElementById('rs'); rbar = document.getElementById('rbar');
  if (hasGL) initScene(); else root.classList.add('nogl');

  document.querySelectorAll('.js-fx').forEach(function(b){ b.addEventListener('click', function(){ setFx(!S.fx); }); });
  setFx(S.fx);

  addEventListener('pointermove', function(e){ S.mx = (e.clientX / innerWidth - .5) * 2; S.my = -(e.clientY / innerHeight - .5) * 2; }, { passive: true });
  addEventListener('scroll', onScroll, { passive: true });
  var rt; addEventListener('resize', function(){ clearTimeout(rt); rt = setTimeout(resize, 120); });

  resize();
  if (hasGL && !running){ running = true; requestAnimationFrame(function(n){ last = n; frame(n); }); }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function(){ resize(); if (window.ScrollTrigger) ScrollTrigger.refresh(); });
  addEventListener('load', resize);

  /* легкий паралакс карток при прокрутці */
  if (window.gsap && window.ScrollTrigger && !reduce){
    gsap.registerPlugin(ScrollTrigger);
    document.querySelectorAll('.card').forEach(function(c){
      gsap.fromTo(c, { y: 44 }, { y: -44, ease: 'none', scrollTrigger: { trigger: c.parentNode, start: 'top bottom', end: 'bottom top', scrub: true } });
    });
  }
}

window.Scene = { init: init, flyTo: flyTo, refreshLang: refreshLang };
})();
export {};
