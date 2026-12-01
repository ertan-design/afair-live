(function () {
  'use strict';
  var DURUM = { kare: 0, olcek: 1, sahne: 'yok', hata: [], xr: { ar: false, vr: false, oturum: false } };
  window.__ote = DURUM;
  var TOHUM = parseFloat(document.body.getAttribute('data-tohum')) || 0.5;
  var PAL12 = ['#00A0E9', '#70C6F4', '#E4007F', '#F182B6', '#FACC15', '#E60012', '#009944', '#1D4ED8', '#7F7F7F', '#B2B2B2', '#334155', '#0F172A'];
  var cv = document.getElementById('c');
  function $(i) { return document.getElementById(i); }
  function mesaj(m) { var e = $('mesaj'); e.textContent = m; document.body.classList.add('yok'); setTimeout(function () { document.body.classList.remove('yok'); }, 3200); }
  var azalt = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var oto = !azalt, gizli = false, cizmeli = true;
  window.addEventListener('error', function (e) { DURUM.hata.push(String(e.message)); });

  function hex(h) { return [parseInt(h.substr(1, 2), 16) / 255, parseInt(h.substr(3, 2), 16) / 255, parseInt(h.substr(5, 2), 16) / 255]; }
  var CANLI8 = [0, 2, 4, 5, 6, 7, 1, 3]; /* doygun renkler: gri/koyu lacivert zemin icin ayrilir */
  var ib = Math.floor(TOHUM * 8);
  var PAL = [hex(PAL12[CANLI8[ib % 8]]), hex(PAL12[CANLI8[(ib + 2) % 8]]), hex(PAL12[CANLI8[(ib + 4) % 8]]), hex(PAL12[CANLI8[(ib + 6) % 8]])];

  /* ---------- WebGL2 ---------- */
  var gl = null;
  try { gl = cv.getContext('webgl2', { antialias: false, alpha: true, powerPreference: 'high-performance', premultipliedAlpha: false }); } catch (e) { gl = null; }
  if (!gl) { yedek(); return; }

  var VS = '#version 300 es\nvoid main(){vec2 p=vec2(float((gl_VertexID<<1)&2),float(gl_VertexID&2));gl_Position=vec4(p*2.0-1.0,0.0,1.0);}';
  var FS = [
    '#version 300 es',
    'precision highp float;',
    'out vec4 o;',
    'uniform vec2 uRes; uniform float uT; uniform vec3 uRo; uniform mat3 uCam; uniform float uFov; uniform float uSeed;',
    'uniform vec3 uPal[4]; uniform float uBlend; uniform float uXR; uniform mat4 uInvVP; uniform vec4 uVp; uniform vec3 uCenter; uniform float uScale;',
    'mat2 R(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}',
    'float hs(float n){return fract(sin(n*127.1)*43758.5453);}',
    'vec3 pal(float t){t=fract(t)*3.0;vec3 c=mix(uPal[0],uPal[1],smoothstep(0.0,1.0,t));c=mix(c,uPal[2],smoothstep(1.0,2.0,t));return mix(c,uPal[3],smoothstep(2.0,3.0,t));}',
    'float gyr(vec3 p,float k,float th){p*=k;return (abs(dot(sin(p),cos(p.zxy)))-th)/(k*1.6);}',
    'vec2 map(vec3 p){',
    '  p.xz*=R(uT*0.12+uSeed*6.28); p.yz*=R(0.35*sin(uT*0.1));',
    '  float k=5.0+4.0*fract(uSeed*3.3); float th=0.30+0.1*sin(uT*0.4+uSeed*9.0);',
    '  float g=gyr(p,k,th); float sh=max(abs(length(p)-1.12)-0.36,g);',
    '  float core=length(p)-(0.40+0.05*sin(uT*1.7));',
    '  float orb=1000.0;',
    '  for(int i=0;i<3;i++){float a=uT*0.6+float(i)*2.094+uSeed*6.0; vec3 c=vec3(cos(a)*1.58,sin(a*0.7)*0.45,sin(a)*1.58); orb=min(orb,length(p-c)-0.1);}',
    '  float d=min(sh,min(core,orb)); float id=0.0; if(d==core)id=1.0; else if(d==orb)id=2.0;',
    '  return vec2(d,id);',
    '}',
    'float aoh(vec3 p,vec3 n){float ao=0.0,sc=1.0;for(int i=0;i<4;i++){float h=0.02+0.1*float(i);ao+=(h-map(p+n*h).x)*sc;sc*=0.72;}return clamp(1.0-2.4*ao,0.0,1.0);}',
    'vec3 nor(vec3 p,float t){float e=max(0.0006,0.0009*t);vec2 k=vec2(e,0.0);',
    '  return normalize(vec3(map(p+k.xyy).x-map(p-k.xyy).x,map(p+k.yxy).x-map(p-k.yxy).x,map(p+k.yyx).x-map(p-k.yyx).x));}',
    'vec3 bgc(vec3 rd){vec3 g=mix(vec3(0.008,0.01,0.025),uPal[0]*0.07,smoothstep(-0.3,0.9,rd.y));g+=uPal[2]*0.03*smoothstep(0.2,-0.9,rd.y);float st=hs(dot(floor(rd*190.0),vec3(1.0,57.0,113.0)));g+=vec3(step(0.9985,st))*0.85;return g;}',
    'void main(){',
    '  vec3 ro,rd; vec2 uv;',
    '  if(uXR>0.5){',
    '    vec2 ndc=(gl_FragCoord.xy-uVp.xy)/uVp.zw*2.0-1.0;',
    '    vec4 a=uInvVP*vec4(ndc,-1.0,1.0); vec4 b=uInvVP*vec4(ndc,1.0,1.0);',
    '    vec3 pa=a.xyz/a.w,pb=b.xyz/b.w; ro=(pa-uCenter)/uScale; rd=normalize(pb-pa); uv=ndc;',
    '  } else {',
    '    uv=(gl_FragCoord.xy*2.0-uRes)/uRes.y; ro=uRo; rd=normalize(uCam*vec3(uv*uFov,1.0));',
    '  }',
    '  float t=0.0,dm=1000.0,idm=0.0,acc=0.0; int steps=0; bool hit=false;',
    '  float b0=dot(ro,rd); float c0=dot(ro,ro)-3.7; float h0=b0*b0-c0;',
    '  if(h0>0.0){t=max(0.0,-b0-sqrt(h0));}else{t=30.0;}',
    '  for(int i=0;i<96;i++){',
    '    if(t>12.0)break;',
    '    vec3 pp=ro+rd*t; vec2 m=map(pp); dm=min(dm,m.x); idm=m.y; steps=i;',
    '    acc+=exp(-(length(pp)-0.4)*4.0)*0.012;',
    '    if(m.x<0.0006*t){hit=true;break;}',
    '    t+=m.x*0.72;',
    '  }',
    '  float glow=exp(-dm*9.0)*0.55; vec3 col; vec3 bg=bgc(rd);',
    '  if(hit){',
    '    vec3 p=ro+rd*t; vec3 n=nor(p,t); vec3 L=normalize(vec3(sin(uT*0.23)*0.9,0.7,cos(uT*0.23)*0.9));',
    '    float dif=max(dot(n,L),0.0); float ao=aoh(p,n); float rim=pow(1.0-max(dot(n,-rd),0.0),3.0);',
    '    float spe=pow(max(dot(reflect(rd,n),L),0.0),32.0);',
    '    if(idm>1.5){ col=pal(uSeed+0.33)*1.6*(0.4+dif*0.6)+vec3(spe); }',
    '    else if(idm>0.5){ col=vec3(1.0,0.9,0.7)*(1.4+0.4*sin(uT*3.0)); }',
    '    else { vec3 base=pal(length(p)*0.55+p.y*0.25+uSeed+0.04*uT); col=base*(0.06+1.1*dif)*ao+pal(length(p)+0.5)*rim*0.8*ao+vec3(spe)*0.6*ao+base*0.05; }',
    '    col*=exp(-0.05*max(t-2.2,0.0));',
    '  } else { col=bg; }',
    '  col+=pal(0.2+uT*0.02+uSeed)*acc*1.4+vec3(1.0,0.85,0.6)*acc*0.35;',
    '  col+=pal(0.2+dm*2.0+uT*0.02)*glow*0.6;',
    '  float a=1.0;',
    '  if(uBlend>0.5){ a=clamp((hit?1.0:0.0)+glow*1.4+acc*1.2,0.0,1.0); if(!hit){col=pal(0.2+dm*2.0)*glow*0.6+pal(0.2+uSeed)*acc*1.4;} }',
    '  col=col/(1.0+col*0.9); col=pow(col,vec3(0.4545));',
    '  col*=1.0-0.28*dot(uv*0.5,uv*0.5);',
    '  col+=(hs(dot(gl_FragCoord.xy,vec2(12.9898,78.233))+uT)-0.5)*0.015;',
    '  o=vec4(col*(uBlend>0.5?a:1.0),a);',
    '}'
  ].join('\n');

  function derle(tur, kaynak) {
    var s = gl.createShader(tur); gl.shaderSource(s, kaynak); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { DURUM.hata.push('shader: ' + gl.getShaderInfoLog(s)); return null; }
    return s;
  }
  var vs = derle(gl.VERTEX_SHADER, VS), fs = derle(gl.FRAGMENT_SHADER, FS), pr = null;
  if (vs && fs) {
    pr = gl.createProgram(); gl.attachShader(pr, vs); gl.attachShader(pr, fs); gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { DURUM.hata.push('baglama: ' + gl.getProgramInfoLog(pr)); pr = null; }
  }
  if (!pr) { gl = null; yedek(); return; }
  DURUM.sahne = 'webgl2';
  gl.useProgram(pr);
  var vao = gl.createVertexArray(); gl.bindVertexArray(vao);
  var U = {};
  ['uRes', 'uT', 'uRo', 'uCam', 'uFov', 'uSeed', 'uPal', 'uBlend', 'uXR', 'uInvVP', 'uVp', 'uCenter', 'uScale'].forEach(function (n) { U[n] = gl.getUniformLocation(pr, n); });
  gl.uniform3fv(U.uPal, [].concat(PAL[0], PAL[1], PAL[2], PAL[3]));
  gl.uniform1f(U.uSeed, TOHUM);

  /* ---------- kamera ---------- */
  var yaw = 0.6 + TOHUM * 6.28, pit = 0.28, dist = 3.5, gy = 0, gp = 0, egimAcik = false;
  function norm(v) { var l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; }
  function cross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function kamera() {
    var Y = yaw + gy, P = Math.max(-1.35, Math.min(1.35, pit + gp)), cp = Math.cos(P);
    var asp = cv.clientWidth / Math.max(1, cv.clientHeight), dd = dist * Math.max(1, 0.8 / asp); /* dikey telefonda kure kirpilmasin */
    var ro = [dd * cp * Math.sin(Y), dd * Math.sin(P), dd * cp * Math.cos(Y)];
    var f = norm([-ro[0], -ro[1], -ro[2]]), r = norm(cross(f, [0, 1, 0])), u = cross(r, f);
    return { ro: ro, m: [r[0], r[1], r[2], u[0], u[1], u[2], f[0], f[1], f[2]] };
  }

  /* ---------- boyut ve uyarlanir cozunurluk ---------- */
  var olcek = 0.75;
  function boyut() {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var w = Math.max(2, Math.floor(cv.clientWidth * dpr * olcek)), h = Math.max(2, Math.floor(cv.clientHeight * dpr * olcek));
    if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
    DURUM.olcek = Math.round(olcek * 100) / 100;
  }
  window.addEventListener('resize', function () { boyut(); cizmeli = true; });

  /* ---------- cizim ---------- */
  var t0 = performance.now(), sonT = t0, dtAcc = 0, dtN = 0, durdu = false, tZaman = 0, xrOturum = null, xrUzay = null, xrMod = '';
  function ciz(zaman, xr) {
    gl.uniform1f(U.uT, zaman);
    if (!xr) {
      var k = kamera();
      gl.uniform2f(U.uRes, cv.width, cv.height);
      gl.uniform3fv(U.uRo, k.ro);
      gl.uniformMatrix3fv(U.uCam, false, k.m);
      gl.uniform1f(U.uFov, 0.62);
      gl.uniform1f(U.uXR, 0); gl.uniform1f(U.uBlend, 0);
    }
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    DURUM.kare++;
  }
  function kare(now) {
    requestAnimationFrame(kare);
    if (xrOturum || gizli) { sonT = now; return; }
    var dt = Math.min(0.1, (now - sonT) / 1000); sonT = now;
    if (!durdu) { tZaman += dt; if (oto) { yaw += dt * 0.085; } }
    if (!(oto && !durdu) && !cizmeli && !egimAcik) { return; }
    cizmeli = false;
    boyut(); gl.viewport(0, 0, cv.width, cv.height);
    ciz(tZaman, false);
    ses3d(tZaman);
    dtAcc += dt; dtN++;
    if (dtN >= 24) {
      var ort = dtAcc / dtN; dtAcc = 0; dtN = 0;
      if (ort > 0.026 && olcek > 0.34) { olcek = Math.max(0.34, olcek * 0.82); }
      else if (ort < 0.014 && olcek < 1.0) { olcek = Math.min(1.0, olcek * 1.12); }
    }
  }
  boyut();

  /* ---------- girdi: surukle, kaydir, tusla ---------- */
  var isaret = {}, sonUzak = 0;
  cv.addEventListener('pointerdown', function (e) { cv.setPointerCapture(e.pointerId); isaret[e.pointerId] = [e.clientX, e.clientY]; sonUzak = 0; oto = false; cv.focus(); });
  cv.addEventListener('pointermove', function (e) {
    var p = isaret[e.pointerId]; if (!p) return;
    var ids = Object.keys(isaret);
    if (ids.length === 2) {
      var a = isaret[ids[0]], b = isaret[ids[1]]; isaret[e.pointerId] = [e.clientX, e.clientY];
      var u = Math.hypot(isaret[ids[0]][0] - isaret[ids[1]][0], isaret[ids[0]][1] - isaret[ids[1]][1]);
      if (sonUzak) { dist = Math.max(1.6, Math.min(6.2, dist * sonUzak / u)); }
      sonUzak = u;
    } else {
      yaw -= (e.clientX - p[0]) * 0.006; pit += (e.clientY - p[1]) * 0.006; pit = Math.max(-1.35, Math.min(1.35, pit));
      isaret[e.pointerId] = [e.clientX, e.clientY];
    }
    cizmeli = true;
  });
  function birak(e) { delete isaret[e.pointerId]; sonUzak = 0; }
  cv.addEventListener('pointerup', birak); cv.addEventListener('pointercancel', birak);
  cv.addEventListener('wheel', function (e) { e.preventDefault(); dist = Math.max(1.6, Math.min(6.2, dist * (1 + e.deltaY * 0.001))); cizmeli = true; }, { passive: false });
  window.addEventListener('keydown', function (e) {
    var k = e.key, bildi = true;
    if (k === ' ') { durdur(); }
    else if (k === 'ArrowLeft') { yaw -= 0.08; } else if (k === 'ArrowRight') { yaw += 0.08; }
    else if (k === 'ArrowUp') { pit = Math.min(1.35, pit + 0.06); } else if (k === 'ArrowDown') { pit = Math.max(-1.35, pit - 0.06); }
    else if (k === '+' || k === '=') { dist = Math.max(1.6, dist * 0.94); } else if (k === '-') { dist = Math.min(6.2, dist * 1.06); }
    else { bildi = false; }
    if (bildi) { e.preventDefault(); cizmeli = true; }
  });
  function durdur() { durdu = !durdu; $('dur').setAttribute('aria-pressed', durdu ? 'true' : 'false'); $('dur').textContent = durdu ? '▶ Devam' : '⏸ Durdur'; cizmeli = true; }
  $('dur').addEventListener('click', durdur);
  document.addEventListener('visibilitychange', function () { gizli = document.hidden; sonT = performance.now(); });

  /* ---------- egim (jiroskop) ---------- */
  if (window.DeviceOrientationEvent && ('ontouchstart' in window || navigator.maxTouchPoints > 0)) { $('egim').hidden = false; }
  function egimDinle(e) { if (e.gamma == null) return; gy = (e.gamma / 45) * 0.5; gp = ((e.beta || 60) - 60) / 45 * 0.4; }
  $('egim').addEventListener('click', function () {
    var ac = function () { egimAcik = true; window.addEventListener('deviceorientation', egimDinle); $('egim').setAttribute('aria-pressed', 'true'); };
    if (egimAcik) { egimAcik = false; window.removeEventListener('deviceorientation', egimDinle); gy = gp = 0; $('egim').setAttribute('aria-pressed', 'false'); cizmeli = true; return; }
    if (window.DeviceOrientationEvent && typeof DeviceOrientationEvent.requestPermission === 'function') {
      DeviceOrientationEvent.requestPermission().then(function (s) { if (s === 'granted') ac(); else mesaj('Eğim izni verilmedi.'); }).catch(function () { mesaj('Eğim açılamadı.'); });
    } else { ac(); }
  });

  /* ---------- uzamsal ses (yalniz dugmeyle) ---------- */
  var AC = null, ses = null, sesAcik = false;
  function sesKur() {
    try {
      var A = window.AudioContext || window.webkitAudioContext;
      if (!A) { mesaj('Bu tarayıcı ses desteklemiyor.'); return false; }
      AC = new A();
      var master = AC.createGain(); master.gain.value = 0; master.connect(AC.destination);
      var pan = AC.createPanner(); pan.panningModel = 'HRTF'; pan.distanceModel = 'inverse'; pan.refDistance = 1; pan.connect(master);
      var f0 = [110, 123.47, 146.83, 164.81, 196][Math.floor(TOHUM * 5) % 5], list = [];
      [1, 1.5, 2, 3.01].forEach(function (k, i) {
        var o = AC.createOscillator(); o.type = i % 2 ? 'sawtooth' : 'triangle'; o.frequency.value = f0 * k; o.detune.value = (i - 1.5) * 7;
        var g = AC.createGain(); g.gain.value = 0.07 / (i + 1);
        var f = AC.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 500 + i * 300; f.Q.value = 2;
        o.connect(f); f.connect(g); g.connect(pan); o.start(); list.push(f);
      });
      var lfo = AC.createOscillator(); lfo.frequency.value = 0.07; var lg = AC.createGain(); lg.gain.value = 300; lfo.connect(lg);
      list.forEach(function (f) { lg.connect(f.frequency); }); lfo.start();
      ses = { master: master, pan: pan }; return true;
    } catch (e) { DURUM.hata.push('ses: ' + e.message); return false; }
  }
  $('ses').addEventListener('click', function () {
    if (!ses && !sesKur()) return;
    sesAcik = !sesAcik; $('ses').setAttribute('aria-pressed', sesAcik ? 'true' : 'false'); $('ses').textContent = sesAcik ? '🔊 Ses' : '🔈 Ses';
    try { if (AC.state === 'suspended') AC.resume(); ses.master.gain.cancelScheduledValues(AC.currentTime); ses.master.gain.linearRampToValueAtTime(sesAcik ? 0.6 : 0, AC.currentTime + 1.2); } catch (e) { DURUM.hata.push('ses: ' + e.message); }
  });
  function ses3d(z) {
    if (!ses || !sesAcik) return;
    try { var x = Math.sin(z * 0.22) * 3, zz = Math.cos(z * 0.22) * 3; if (ses.pan.positionX) { ses.pan.positionX.value = x; ses.pan.positionZ.value = zz; } else { ses.pan.setPosition(x, 0, zz); } } catch (e) { /* sessiz */ }
  }

  /* ---------- tam ekran ---------- */
  var de = document.documentElement;
  if (de.requestFullscreen) { $('tam').hidden = false; $('tam').addEventListener('click', function () { if (document.fullscreenElement) document.exitFullscreen(); else de.requestFullscreen().catch(function () { mesaj('Tam ekran açılamadı.'); }); }); }

  /* ---------- WebXR: AR ve VR (oturum yalniz gercek cihazda) ---------- */
  function carp(a, b) { var c = new Array(16), i, j, k; for (i = 0; i < 4; i++) for (j = 0; j < 4; j++) { var s = 0; for (k = 0; k < 4; k++) s += a[k * 4 + j] * b[i * 4 + k]; c[i * 4 + j] = s; } return c; }
  function ters(m) {
    var a = m, inv = new Array(16);
    inv[0] = a[5] * a[10] * a[15] - a[5] * a[11] * a[14] - a[9] * a[6] * a[15] + a[9] * a[7] * a[14] + a[13] * a[6] * a[11] - a[13] * a[7] * a[10];
    inv[4] = -a[4] * a[10] * a[15] + a[4] * a[11] * a[14] + a[8] * a[6] * a[15] - a[8] * a[7] * a[14] - a[12] * a[6] * a[11] + a[12] * a[7] * a[10];
    inv[8] = a[4] * a[9] * a[15] - a[4] * a[11] * a[13] - a[8] * a[5] * a[15] + a[8] * a[7] * a[13] + a[12] * a[5] * a[11] - a[12] * a[7] * a[9];
    inv[12] = -a[4] * a[9] * a[14] + a[4] * a[10] * a[13] + a[8] * a[5] * a[14] - a[8] * a[6] * a[13] - a[12] * a[5] * a[10] + a[12] * a[6] * a[9];
    inv[1] = -a[1] * a[10] * a[15] + a[1] * a[11] * a[14] + a[9] * a[2] * a[15] - a[9] * a[3] * a[14] - a[13] * a[2] * a[11] + a[13] * a[3] * a[10];
    inv[5] = a[0] * a[10] * a[15] - a[0] * a[11] * a[14] - a[8] * a[2] * a[15] + a[8] * a[3] * a[14] + a[12] * a[2] * a[11] - a[12] * a[3] * a[10];
    inv[9] = -a[0] * a[9] * a[15] + a[0] * a[11] * a[13] + a[8] * a[1] * a[15] - a[8] * a[3] * a[13] - a[12] * a[1] * a[11] + a[12] * a[3] * a[9];
    inv[13] = a[0] * a[9] * a[14] - a[0] * a[10] * a[13] - a[8] * a[1] * a[14] + a[8] * a[2] * a[13] + a[12] * a[1] * a[10] - a[12] * a[2] * a[9];
    inv[2] = a[1] * a[6] * a[15] - a[1] * a[7] * a[14] - a[5] * a[2] * a[15] + a[5] * a[3] * a[14] + a[13] * a[2] * a[7] - a[13] * a[3] * a[6];
    inv[6] = -a[0] * a[6] * a[15] + a[0] * a[7] * a[14] + a[4] * a[2] * a[15] - a[4] * a[3] * a[14] - a[12] * a[2] * a[7] + a[12] * a[3] * a[6];
    inv[10] = a[0] * a[5] * a[15] - a[0] * a[7] * a[13] - a[4] * a[1] * a[15] + a[4] * a[3] * a[13] + a[12] * a[1] * a[7] - a[12] * a[3] * a[5];
    inv[14] = -a[0] * a[5] * a[14] + a[0] * a[6] * a[13] + a[4] * a[1] * a[14] - a[4] * a[2] * a[13] - a[12] * a[1] * a[6] + a[12] * a[2] * a[5];
    inv[3] = -a[1] * a[6] * a[11] + a[1] * a[7] * a[10] + a[5] * a[2] * a[11] - a[5] * a[3] * a[10] - a[9] * a[2] * a[7] + a[9] * a[3] * a[6];
    inv[7] = a[0] * a[6] * a[11] - a[0] * a[7] * a[10] - a[4] * a[2] * a[11] + a[4] * a[3] * a[10] + a[8] * a[2] * a[7] - a[8] * a[3] * a[6];
    inv[11] = -a[0] * a[5] * a[11] + a[0] * a[7] * a[9] + a[4] * a[1] * a[11] - a[4] * a[3] * a[9] - a[8] * a[1] * a[7] + a[8] * a[3] * a[5];
    inv[15] = a[0] * a[5] * a[10] - a[0] * a[6] * a[9] - a[4] * a[1] * a[10] + a[4] * a[2] * a[9] + a[8] * a[1] * a[6] - a[8] * a[2] * a[5];
    var det = a[0] * inv[0] + a[1] * inv[4] + a[2] * inv[8] + a[3] * inv[12];
    if (!det) return null;
    det = 1 / det; for (var i = 0; i < 16; i++) inv[i] *= det; return inv;
  }
  function xrKare(t, cerceve) {
    var s = cerceve.session; s.requestAnimationFrame(xrKare);
    var poz = cerceve.getViewerPose(xrUzay); if (!poz) return;
    var kat = s.renderState.baseLayer; gl.bindFramebuffer(gl.FRAMEBUFFER, kat.framebuffer);
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    for (var i = 0; i < poz.views.length; i++) {
      var v = poz.views[i], vp = kat.getViewport(v);
      gl.viewport(vp.x, vp.y, vp.width, vp.height);
      var iv = ters(carp(v.projectionMatrix, v.transform.inverse.matrix)); if (!iv) continue;
      gl.uniformMatrix4fv(U.uInvVP, false, iv);
      gl.uniform4f(U.uVp, vp.x, vp.y, vp.width, vp.height);
      gl.uniform2f(U.uRes, vp.width, vp.height);
      gl.uniform3f(U.uCenter, 0, 1.15, -1.5); gl.uniform1f(U.uScale, 0.45);
      gl.uniform1f(U.uXR, 1); gl.uniform1f(U.uBlend, xrMod === 'immersive-ar' ? 1 : 0);
      gl.uniform1f(U.uT, (performance.now() - t0) / 1000);
      gl.drawArrays(gl.TRIANGLES, 0, 3); DURUM.kare++;
    }
  }
  function xrBasla(mod) {
    gl.makeXRCompatible().then(function () { return navigator.xr.requestSession(mod, { optionalFeatures: ['local-floor'] }); }).then(function (s) {
      xrOturum = s; xrMod = mod; DURUM.xr.oturum = true;
      s.addEventListener('end', function () { xrOturum = null; xrMod = ''; DURUM.xr.oturum = false; gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.uniform1f(U.uXR, 0); cizmeli = true; });
      s.updateRenderState({ baseLayer: new XRWebGLLayer(s, gl, { alpha: mod === 'immersive-ar' }) });
      return s.requestReferenceSpace('local-floor').catch(function () { return s.requestReferenceSpace('local'); }).then(function (uzay) { xrUzay = uzay; s.requestAnimationFrame(xrKare); });
    }).catch(function (e) { mesaj('XR başlatılamadı: ' + (e && e.message ? e.message : e)); });
  }
  if (navigator.xr && navigator.xr.isSessionSupported) {
    navigator.xr.isSessionSupported('immersive-ar').then(function (o) { DURUM.xr.ar = !!o; if (o) { $('ar').hidden = false; $('ar').addEventListener('click', function () { xrBasla('immersive-ar'); }); } }).catch(function () { });
    navigator.xr.isSessionSupported('immersive-vr').then(function (o) { DURUM.xr.vr = !!o; if (o) { $('vr').hidden = false; $('vr').addEventListener('click', function () { xrBasla('immersive-vr'); }); } }).catch(function () { });
  }

  requestAnimationFrame(kare);

  /* ---------- WebGL2 yoksa: sade 2B yedek ---------- */
  function yedek() {
    DURUM.sahne = '2d';
    var c = cv.getContext('2d'); if (!c) { mesaj('Bu cihaz çizim desteklemiyor.'); return; }
    mesaj('Bu cihaz WebGL2 desteklemiyor; sade animasyon gösteriliyor.');
    var z = 0;
    function f() {
      var w = cv.width = cv.clientWidth, h = cv.height = cv.clientHeight; z += 0.01;
      var g = c.createLinearGradient(0, 0, w, h); g.addColorStop(0, '#05060f'); g.addColorStop(1, PAL12[Math.floor(TOHUM * 12) % 12]); c.fillStyle = g; c.fillRect(0, 0, w, h);
      for (var i = 0; i < 14; i++) { c.beginPath(); c.arc(w / 2 + Math.cos(z + i) * w * 0.3, h / 2 + Math.sin(z * 1.3 + i * 2) * h * 0.25, 6 + i * 3, 0, 6.283); c.fillStyle = PAL12[(i + Math.floor(TOHUM * 12)) % 12] + '88'; c.fill(); }
      DURUM.kare++; if (!azalt) requestAnimationFrame(f);
    }
    f();
  }
})();
