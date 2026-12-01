(() => {
  "use strict";

  const BANTLAR_12 = [
    { cls: "k01", ad: "B01", rgb: [0.22, 0.14, 0.36], hz: 196.00 },
    { cls: "k02", ad: "B02", rgb: [0.58, 0.20, 0.92], hz: 220.00 },
    { cls: "k03", ad: "B03", rgb: [0.42, 0.46, 0.58], hz: 246.94 },
    { cls: "k04", ad: "B04", rgb: [0.76, 0.80, 0.88], hz: 261.63 },
    { cls: "k05", ad: "B05", rgb: [0.00, 0.66, 0.91], hz: 293.66 },
    { cls: "k06", ad: "B06", rgb: [0.50, 0.90, 1.00], hz: 329.63 },
    { cls: "k07", ad: "B07", rgb: [0.85, 0.11, 0.52], hz: 369.99 },
    { cls: "k08", ad: "B08", rgb: [1.00, 0.58, 0.82], hz: 392.00 },
    { cls: "k09", ad: "B09", rgb: [1.00, 0.84, 0.04], hz: 440.00 },
    { cls: "k10", ad: "B10", rgb: [0.94, 0.20, 0.14], hz: 493.88 },
    { cls: "k11", ad: "B11", rgb: [0.00, 0.72, 0.42], hz: 523.25 },
    { cls: "k12", ad: "B12", rgb: [0.16, 0.28, 1.00], hz: 587.33 }
  ];

  const ALAN_KIMLIK = {
    "emre.ertanaraz.com": ["EMRE · KUANTUM BELGE & IŞIK ALANI", "4B Hopf Hiper-Torus, Kooima gözlüksüz portal, 4-yönlü piramit hologram ve 16-bakışlı lentiküler ışık alanı."],
    "gospor.com": ["SPORTIQ · 4B HOLOGRAFİK SAHA ANALİTİĞİ", "Sporun IQ'su için gözlüksüz anamorfik derinlik, 4-yönlü piramit projeksiyon ve 12-bant fotonik vektör alanı."],
    "fenerbahce.gospor.com": ["PERFORMANS 365 · HOLOGRAFİK SCOUT", "Analizden deneyime, her açıdan performans — 4B biyomekanik manifold ve stereoskopik derinlik sahnesi."],
    "pureaker.com": ["NEXTPLAY · SPORTS LAB IŞIK ALANI", "Sporun geleceğini 4B hacimsel ışın yürütme, Kooima perspektifi ve uzamsal ses rezonansıyla keşfet."],
    "metasfer.com": ["SPORTIQ 360 · UZAMSAL HOLOGRAM EVRENİ", "VR ötesinde gözlüksüz 16-bakışlı ışık alanı matrisi ve gerçek zamanlı GPU kırınım fiziği."],
    "selinahbap.com": ["SELİNAHBAP · İNSAN HALKASI HOLOGRAMI", "Sekiz seçkin yaşam kapısını 4B fotonik kristal ve 12-bant spektral kırınımla birleştiren merkez sahne."],
    "afair.studio": ["AFAIR STUDIO · FOTONİK KUMAŞ KIRINIMI", "İpek ve dokuma liflerinin 12-bant Abbe dispersiyonu ve anamorfik derinlik simülasyonu."],
    "afair.live": ["AFAIR LIVE · HOLOGRAFİK PODYUM", "Canlı sahne ışık alanı, 4-yönlü Pepper's Ghost piramit yansıması ve uzamsal HRTF ses."],
    "terfi27.ertanaraz.com": ["TERFİ 27 · KUANTUM MAKBUZ KÖPRÜSÜ", "27 evreli doğrulama zincirinin 4B Clifford manifold ve gerçek zamanlı GPU ışın yürütme sahnesi."],
    "kutu.ertanaraz.com": ["GAIA ÖLÇÜM KUTUSU · 4B PİRAMİT ALANI", "Yedi katmanlı piramit matrisinin hacimsel SDF kırınım ve stereoskopik ışık alanı görünümü."]
  };

  const durum = {
    mod: 0, // 0: Kooima Anamorfik Portal, 1: 4-Yonlu Piramit Hologram, 2: Cift Goz Stereo 3B, 3: 16-Bakisli Quilt Isik Alani
    yaw: 0.45,
    pitch: 0.22,
    w4d: 0.65,
    dispersiyon: 0.72,
    headX: 0.0,
    headY: 0.0,
    renk: [0.58, 0.20, 0.92],
    kameraAcik: false,
    sesAcik: false,
    xrDestek: false,
    motorAdi: "Başlatılıyor"
  };

  let sesCtx = null, panner = null, osc1 = null, osc2 = null, kazanc = null;

  function alanKimligiUygula() {
    const h = (window.location.hostname || "").replace(/^www\./, "").toLowerCase();
    const bEl = document.getElementById("alanBaslik");
    const oEl = document.getElementById("alanOzet");
    const mEl = document.getElementById("ustMarkaMetin");
    if (mEl && h) mEl.textContent = h;
    if (ALAN_KIMLIK[h]) {
      if (bEl) bEl.textContent = ALAN_KIMLIK[h][0];
      if (oEl) oEl.textContent = ALAN_KIMLIK[h][1];
    }
  }

  function sesGuncelle(frekans) {
    if (!durum.sesAcik || !osc1 || !osc2 || !sesCtx) return;
    const t = sesCtx.currentTime;
    osc1.frequency.setTargetAtTime(frekans, t, 0.08);
    osc2.frequency.setTargetAtTime(frekans * 1.4983, t, 0.08);
  }

  function sesAcKapat() {
    const btn = document.getElementById("btnSes");
    if (!sesCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      sesCtx = new Ctx();
      panner = sesCtx.createPanner();
      panner.panningModel = "HRTF";
      panner.distanceModel = "inverse";
      kazanc = sesCtx.createGain();
      kazanc.gain.value = 0.055;
      osc1 = sesCtx.createOscillator();
      osc2 = sesCtx.createOscillator();
      osc1.type = "sine";
      osc2.type = "triangle";
      osc1.frequency.value = 220;
      osc2.frequency.value = 329.63;
      osc1.connect(kazanc);
      osc2.connect(kazanc);
      kazanc.connect(panner);
      panner.connect(sesCtx.destination);
      osc1.start();
      osc2.start();
      durum.sesAcik = true;
    } else {
      durum.sesAcik = !durum.sesAcik;
      kazanc.gain.setTargetAtTime(durum.sesAcik ? 0.055 : 0.0001, sesCtx.currentTime, 0.06);
    }
    if (btn) btn.classList.toggle("secili", durum.sesAcik);
  }

  async function kameraTakibiAc() {
    const btn = document.getElementById("btnKamera");
    const vid = document.getElementById("camTrackVid");
    const cnv = document.getElementById("camTrackCnv");
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || !vid || !cnv) return;
    if (durum.kameraAcik) {
      durum.kameraAcik = false;
      if (vid.srcObject) {
        vid.srcObject.getTracks().forEach((tr) => tr.stop());
        vid.srcObject = null;
      }
      if (btn) btn.classList.remove("secili");
      return;
    }
    try {
      const akis = await navigator.mediaDevices.getUserMedia({ video: { width: 64, height: 48, facingMode: "user" }, audio: false });
      vid.srcObject = akis;
      await vid.play();
      durum.kameraAcik = true;
      if (btn) btn.classList.add("secili");
      const ctx2d = cnv.getContext("2d", { willReadFrequently: true });
      const izle = () => {
        if (!durum.kameraAcik) return;
        ctx2d.drawImage(vid, 0, 0, 64, 48);
        const px = ctx2d.getImageData(0, 0, 64, 48).data;
        let topAgirlik = 0.001, topX = 0, topY = 0;
        for (let y = 0; y < 48; y++) {
          for (let x = 0; x < 64; x++) {
            const i = (y * 64 + x) * 4;
            const parlak = (px[i] * 0.3 + px[i + 1] * 0.59 + px[i + 2] * 0.11) / 255;
            if (parlak > 0.32) {
              topAgirlik += parlak;
              topX += (0.5 - x / 64) * parlak;
              topY += (0.5 - y / 48) * parlak;
            }
          }
        }
        durum.headX += ((topX / topAgirlik) * 2.2 - durum.headX) * 0.18;
        durum.headY += ((topY / topAgirlik) * 1.8 - durum.headY) * 0.18;
        window.requestAnimationFrame(izle);
      };
      window.requestAnimationFrame(izle);
    } catch (_e) {
      durum.kameraAcik = false;
    }
  }

  /* =========================================================================
   * 1. BIRINCIL MOTOR: GERCEK WEBGPU (navigator.gpu) WGSL 4B ISIN YURUTUCU
   * ========================================================================= */
  async function deneWebGPU(cv) {
    if (!navigator.gpu || !navigator.gpu.requestAdapter) return null;
    try {
      const adapter = await navigator.gpu.requestAdapter();
      if (!adapter) return null;
      const device = await adapter.requestDevice();
      const ctx = cv.getContext("webgpu");
      if (!ctx) return null;
      const format = navigator.gpu.getPreferredCanvasFormat();
      ctx.configure({ device, format, alphaMode: "opaque" });

      const wgsl = `
struct U {
  resTimeMod : vec4<f32>,
  camHead    : vec4<f32>,
  tintDispW4 : vec4<f32>,
};
@group(0) @binding(0) var<uniform> u : U;

struct VSOut {
  @builtin(position) pos : vec4<f32>,
  @location(0) uv : vec2<f32>,
};

@vertex
fn vs(@builtin(vertex_index) vi : u32) -> VSOut {
  var p = array<vec2<f32>, 6>(
    vec2<f32>(-1.0, -1.0), vec2<f32>(1.0, -1.0), vec2<f32>(-1.0, 1.0),
    vec2<f32>(-1.0, 1.0), vec2<f32>(1.0, -1.0), vec2<f32>(1.0, 1.0)
  );
  var o : VSOut;
  o.pos = vec4<f32>(p[vi], 0.0, 1.0);
  o.uv = p[vi] * 0.5 + vec2<f32>(0.5, 0.5);
  return o;
}

fn rot2(a : f32) -> mat2x2<f32> {
  let c = cos(a); let s = sin(a);
  return mat2x2<f32>(c, -s, s, c);
}

fn sdf4DManifold(p3 : vec3<f32>, t : f32, w4 : f32) -> f32 {
  var q = p3;
  let rxy = rot2(t * 0.55 + w4) * q.xy;
  q = vec3<f32>(rxy.x, rxy.y, q.z);
  let rxz = rot2(t * 0.37 - w4 * 0.7) * vec2<f32>(q.x, q.z);
  q = vec3<f32>(rxz.x, q.y, rxz.y);

  // 4B Clifford Torus stereografik izdusumu + Calabi-Yau harmonik katman
  let w = sin(length(q) * 2.4 - t * 1.1 + w4 * 2.0) * 0.28;
  let p4 = vec4<f32>(q, w);
  let dTorus = abs(length(vec2<f32>(length(p4.xy) - 0.92, length(p4.zw) - 0.36))) - 0.15;

  // Ikinci orulen fotonik halka kafesi
  var k = p3;
  let kyz = rot2(-t * 0.72) * k.yz;
  k = vec3<f32>(k.x, kyz.x, kyz.y);
  let dRing = length(vec2<f32>(length(k.xz) - 1.32, k.y)) - 0.055;
  let harmonik = sin(q.x * 6.0 + t) * sin(q.y * 6.0 - t) * sin(q.z * 6.0) * 0.038;
  return min(dTorus + harmonik, dRing);
}

fn normalHesapla(p : vec3<f32>, t : f32, w4 : f32) -> vec3<f32> {
  let e = vec2<f32>(0.0025, -0.0025);
  return normalize(
    e.xyy * sdf4DManifold(p + e.xyy, t, w4) +
    e.yyx * sdf4DManifold(p + e.yyx, t, w4) +
    e.yxy * sdf4DManifold(p + e.yxy, t, w4) +
    e.xxx * sdf4DManifold(p + e.xxx, t, w4)
  );
}

fn sahneIsin(uvIn : vec2<f32>, aspect : f32, gozKayma : vec2<f32>, ekYaw : f32) -> vec3<f32> {
  let t = u.resTimeMod.z;
  let w4 = u.tintDispW4.w;
  let disp = u.tintDispW4.z;
  let p = (uvIn - vec2<f32>(0.5, 0.5)) * vec2<f32>(aspect, 1.0) * 2.0;

  let yaw = u.camHead.x + ekYaw;
  let pitch = u.camHead.y;
  let hx = u.camHead.z + gozKayma.x;
  let hy = u.camHead.w + gozKayma.y;

  // Kooima Off-Axis Anamorfik Pencere Frustumu
  var ro = vec3<f32>(hx * 0.85, hy * 0.75 + 0.18, 3.35);
  var rd = normalize(vec3<f32>(p.x - hx * 0.42, p.y - hy * 0.38, -1.85));

  let cy = rot2(yaw);
  let cp = rot2(pitch);
  let royz = cp * ro.yz; ro = vec3<f32>(ro.x, royz.x, royz.y);
  let roxz = cy * vec2<f32>(ro.x, ro.z); ro = vec3<f32>(roxz.x, ro.y, roxz.y);
  let rdyz = cp * rd.yz; rd = vec3<f32>(rd.x, rdyz.x, rdyz.y);
  let rdxz = cy * vec2<f32>(rd.x, rd.z); rd = vec3<f32>(rdxz.x, rd.y, rdxz.y);

  var dist = 0.0;
  var vurdu = false;
  var glow = 0.0;
  for (var i : i32 = 0; i < 42; i = i + 1) {
    let pos = ro + rd * dist;
    let d = sdf4DManifold(pos, t, w4);
    glow = glow + 0.016 / (0.06 + d * d * 8.0);
    if (d < 0.0022) { vurdu = true; break; }
    dist = dist + d * 0.82;
    if (dist > 8.5) { break; }
  }

  let grapeDeep = vec3<f32>(0.07, 0.03, 0.15);
  let grapeMid  = vec3<f32>(0.58, 0.20, 0.92);
  let secili    = vec3<f32>(u.tintDispW4.x, u.tintDispW4.y, fract(u.tintDispW4.x * 3.7 + u.tintDispW4.y * 2.3));
  var col = grapeDeep * (1.0 - length(p) * 0.18);

  // Parlak Obsidyen Zemin Yansima Izgarasi (y = -1.45)
  if (rd.y < -0.02) {
    let tf = (-1.45 - ro.y) / rd.y;
    if (tf > 0.0 && tf < 11.0 && (!vurdu || tf < dist)) {
      let fp = ro + rd * tf;
      let gx = abs(fract(fp.x * 1.4) - 0.5);
      let gz = abs(fract(fp.z * 1.4) - 0.5);
      let cizgi = smoothstep(0.48, 0.5, max(gx, gz));
      let sonum = exp(-length(fp.xz) * 0.32);
      let yansimaD = sdf4DManifold(vec3<f32>(fp.x, -fp.y - 2.9, fp.z), t, w4);
      let kostik = 0.24 / (0.15 + abs(yansimaD) * 3.0);
      col = col + (grapeMid * cizgi * 0.45 + u.tintDispW4.xyz * kostik * 0.55) * sonum;
    }
  }

  if (vurdu) {
    let hp = ro + rd * dist;
    let n = normalHesapla(hp, t, w4);
    let isik = normalize(vec3<f32>(1.3, 1.9, 1.5));
    let fres = pow(1.0 - max(0.0, dot(-rd, n)), 2.8);
    let diff = max(0.0, dot(n, isik));
    let spec = pow(max(0.0, dot(reflect(-isik, n), -rd)), 28.0);
    // 12-Bant Abbe Spektral Dispersiyon
    let spekR = 0.5 + 0.5 * sin(fres * 6.2 + disp * 4.0 + hp.x * 2.5);
    let spekG = 0.5 + 0.5 * sin(fres * 6.2 + disp * 4.0 + 2.09 + hp.y * 2.5);
    let spekB = 0.5 + 0.5 * sin(fres * 6.2 + disp * 4.0 + 4.18 + hp.z * 2.5);
    let prizma = vec3<f32>(spekR, spekG, spekB);
    col = mix(grapeMid * (0.28 + diff * 0.72), prizma, disp * 0.62) + vec3<f32>(0.96, 0.91, 1.0) * (spec * 0.75 + fres * 0.48);
  }

  col = col + mix(grapeMid, vec3<f32>(0.48, 0.88, 1.0), 0.45) * glow * 0.34;
  return clamp(pow(col, vec3<f32>(0.88)), vec3<f32>(0.02), vec3<f32>(1.0));
}

@fragment
fn fs(in : VSOut) -> @location(0) vec4<f32> {
  let w = u.resTimeMod.x;
  let h = u.resTimeMod.y;
  let aspect = w / max(1.0, h);
  let modNo = i32(u.resTimeMod.w + 0.5);
  let uv = vec2<f32>(in.uv.x, in.uv.y);

  // Mod 1: 4-Yonlu Cam Piramit Hologram (Pepper's Ghost Kadrani)
  if (modNo == 1) {
    let m = uv - vec2<f32>(0.5, 0.5);
    if (length(m) < 0.08) { return vec4<f32>(0.02, 0.01, 0.04, 1.0); }
    var qUv = vec2<f32>(0.5, 0.5);
    var aci = 0.0;
    if (abs(m.y) > abs(m.x)) {
      if (m.y > 0.0) { qUv = vec2<f32>((m.x + 0.28) / 0.56, (m.y - 0.08) / 0.40); aci = 0.0; }
      else { qUv = vec2<f32>((-m.x + 0.28) / 0.56, (-m.y - 0.08) / 0.40); aci = 3.14159; }
    } else {
      if (m.x > 0.0) { qUv = vec2<f32>((m.y + 0.28) / 0.56, (m.x - 0.08) / 0.40); aci = 1.5708; }
      else { qUv = vec2<f32>((-m.y + 0.28) / 0.56, (-m.x - 0.08) / 0.40); aci = -1.5708; }
    }
    if (qUv.x < 0.0 || qUv.x > 1.0 || qUv.y < 0.0 || qUv.y > 1.0) {
      return vec4<f32>(0.02, 0.01, 0.04, 1.0);
    }
    return vec4<f32>(sahneIsin(qUv, 1.0, vec2<f32>(0.0, 0.0), aci), 1.0);
  }

  // Mod 2: Cift Goz Stereoskopik Isik Alani (Gozluksuz Retinal Derinlik)
  if (modNo == 2) {
    let solGoz = uv.x < 0.5;
    let sUv = vec2<f32>(fract(uv.x * 2.0), uv.y);
    let ipd = select(0.11, -0.11, solGoz);
    let ciz = abs(uv.x - 0.5) < 0.002;
    if (ciz) { return vec4<f32>(0.75, 0.52, 0.99, 1.0); }
    return vec4<f32>(sahneIsin(sUv, aspect * 0.5, vec2<f32>(ipd, 0.0), ipd * 0.35), 1.0);
  }

  // Mod 3: 16-Bakisli Lentikuler Quilt Isik Alani Matrisi (4x4 = 16 Aci)
  if (modNo == 3) {
    let gx = floor(uv.x * 4.0);
    let gy = floor(uv.y * 4.0);
    let idx = gy * 4.0 + gx;
    let qUv = fract(uv * 4.0);
    let aciKayma = ((idx / 15.0) - 0.5) * 0.78;
    return vec4<f32>(sahneIsin(qUv, aspect, vec2<f32>(aciKayma * 0.4, 0.0), aciKayma), 1.0);
  }

  return vec4<f32>(sahneIsin(uv, aspect, vec2<f32>(0.0, 0.0), 0.0), 1.0);
}
`;
      const mod = device.createShaderModule({ code: wgsl });
      const pipe = device.createRenderPipeline({
        layout: "auto",
        vertex: { module: mod, entryPoint: "vs" },
        fragment: { module: mod, entryPoint: "fs", targets: [{ format }] },
        primitive: { topology: "triangle-list" }
      });
      const uBuf = device.createBuffer({ size: 48, usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST });
      const bg = device.createBindGroup({ layout: pipe.getBindGroupLayout(0), entries: [{ binding: 0, resource: { buffer: uBuf } }] });
      const veri = new Float32Array(12);

      return {
        ad: "WebGPU WGSL 4B Hacimsel Işın Yürütme",
        ciz(ms) {
          veri[0] = cv.width; veri[1] = cv.height; veri[2] = ms * 0.001; veri[3] = durum.mod;
          veri[4] = durum.yaw; veri[5] = durum.pitch; veri[6] = durum.headX; veri[7] = durum.headY;
          veri[8] = durum.renk[0]; veri[9] = durum.renk[1]; veri[10] = durum.dispersiyon; veri[11] = durum.w4d;
          device.queue.writeBuffer(uBuf, 0, veri);
          const enc = device.createCommandEncoder();
          const pass = enc.beginRenderPass({
            colorAttachments: [{ view: ctx.getCurrentTexture().createView(), loadOp: "clear", clearValue: { r: 0.03, g: 0.01, b: 0.07, a: 1 }, storeOp: "store" }]
          });
          pass.setPipeline(pipe);
          pass.setBindGroup(0, bg);
          pass.draw(6);
          pass.end();
          device.queue.submit([enc.finish()]);
        }
      };
    } catch (_e) {
      return null;
    }
  }

  /* =========================================================================
   * 2. YEDEK MOTOR: WEBGL2 (#version 300 es) HACIMSEL 4B SDF & ISIK ALANI
   * ========================================================================= */
  function deneWebGL2(cv) {
    const gl = cv.getContext("webgl2", { antialias: false, alpha: true, preserveDrawingBuffer: true });
    if (!gl) return null;
    const vs = `#version 300 es
precision highp float;
precision highp int;
const vec2 P[6] = vec2[6](vec2(-1,-1),vec2(1,-1),vec2(-1,1),vec2(-1,1),vec2(1,-1),vec2(1,1));
out vec2 vUv;
void main() {
  vUv = P[gl_VertexID] * 0.5 + 0.5;
  gl_Position = vec4(P[gl_VertexID], 0.0, 1.0);
}`;
    const fs = `#version 300 es
precision highp float;
precision highp int;
in vec2 vUv;
uniform vec4 uResTimeMod;
uniform vec4 uCamHead;
uniform vec4 uTintDispW4;
out vec4 frag;

mat2 rot2(float a){ float c=cos(a), s=sin(a); return mat2(c,-s,s,c); }

float sdf4D(vec3 p3, float t, float w4){
  vec3 q = p3;
  q.xy = rot2(t * 0.55 + w4) * q.xy;
  q.xz = rot2(t * 0.37 - w4 * 0.7) * q.xz;
  float w = sin(length(q) * 2.4 - t * 1.1 + w4 * 2.0) * 0.28;
  vec4 p4 = vec4(q, w);
  float dTorus = abs(length(vec2(length(p4.xy) - 0.92, length(p4.zw) - 0.36))) - 0.15;
  vec3 k = p3;
  k.yz = rot2(-t * 0.72) * k.yz;
  float dRing = length(vec2(length(k.xz) - 1.32, k.y)) - 0.055;
  float harm = sin(q.x * 6.0 + t) * sin(q.y * 6.0 - t) * sin(q.z * 6.0) * 0.038;
  return min(dTorus + harm, dRing);
}

vec3 nrm(vec3 p, float t, float w4){
  vec2 e = vec2(0.0025, -0.0025);
  return normalize(e.xyy*sdf4D(p+e.xyy,t,w4)+e.yyx*sdf4D(p+e.yyx,t,w4)+e.yxy*sdf4D(p+e.yxy,t,w4)+e.xxx*sdf4D(p+e.xxx,t,w4));
}

vec3 isinCiz(vec2 uvIn, float aspect, vec2 gozKayma, float ekYaw){
  float t = uResTimeMod.z;
  float w4 = uTintDispW4.w;
  float disp = uTintDispW4.z;
  vec2 p = (uvIn - 0.5) * vec2(aspect, 1.0) * 2.0;
  float yaw = uCamHead.x + ekYaw;
  float pitch = uCamHead.y;
  float hx = uCamHead.z + gozKayma.x;
  float hy = uCamHead.w + gozKayma.y;

  vec3 ro = vec3(hx * 0.85, hy * 0.75 + 0.18, 3.35);
  vec3 rd = normalize(vec3(p.x - hx * 0.42, p.y - hy * 0.38, -1.85));
  ro.yz = rot2(pitch) * ro.yz; ro.xz = rot2(yaw) * ro.xz;
  rd.yz = rot2(pitch) * rd.yz; rd.xz = rot2(yaw) * rd.xz;

  float dist = 0.0, glow = 0.0;
  bool vurdu = false;
  for(int i=0; i<42; i++){
    vec3 pos = ro + rd * dist;
    float d = sdf4D(pos, t, w4);
    glow += 0.016 / (0.06 + d * d * 8.0);
    if(d < 0.0022){ vurdu = true; break; }
    dist += d * 0.82;
    if(dist > 8.5) break;
  }

  vec3 grapeDeep = vec3(0.07, 0.03, 0.15);
  vec3 grapeMid  = vec3(0.58, 0.20, 0.92);
  vec3 col = grapeDeep * (1.0 - length(p) * 0.18);

  if(rd.y < -0.02){
    float tf = (-1.45 - ro.y) / rd.y;
    if(tf > 0.0 && tf < 11.0 && (!vurdu || tf < dist)){
      vec3 fp = ro + rd * tf;
      float cizgi = smoothstep(0.48, 0.5, max(abs(fract(fp.x*1.4)-0.5), abs(fract(fp.z*1.4)-0.5)));
      float sonum = exp(-length(fp.xz) * 0.32);
      float yd = sdf4D(vec3(fp.x, -fp.y - 2.9, fp.z), t, w4);
      float kostik = 0.24 / (0.15 + abs(yd) * 3.0);
      col += (grapeMid * cizgi * 0.45 + vec3(uTintDispW4.xy, 0.95) * kostik * 0.55) * sonum;
    }
  }

  if(vurdu){
    vec3 hp = ro + rd * dist;
    vec3 n = nrm(hp, t, w4);
    vec3 L = normalize(vec3(1.3, 1.9, 1.5));
    float fres = pow(1.0 - max(0.0, dot(-rd, n)), 2.8);
    float diff = max(0.0, dot(n, L));
    float spec = pow(max(0.0, dot(reflect(-L, n), -rd)), 28.0);
    vec3 prizma = 0.5 + 0.5 * sin(vec3(0.0, 2.09, 4.18) + fres * 6.2 + disp * 4.0 + hp * 2.5);
    col = mix(grapeMid * (0.28 + diff * 0.72), prizma, disp * 0.62) + vec3(0.96, 0.91, 1.0) * (spec * 0.75 + fres * 0.48);
  }
  col += mix(grapeMid, vec3(0.48, 0.88, 1.0), 0.45) * glow * 0.34;
  return clamp(pow(col, vec3(0.88)), vec3(0.02), vec3(1.0));
}

void main(){
  float aspect = uResTimeMod.x / max(1.0, uResTimeMod.y);
  int modNo = int(uResTimeMod.w + 0.5);

  if(modNo == 1){
    vec2 m = vUv - 0.5;
    if(length(m) < 0.08){ frag = vec4(0.02, 0.01, 0.04, 1.0); return; }
    vec2 qUv = vec2(0.5); float aci = 0.0;
    if(abs(m.y) > abs(m.x)){
      if(m.y > 0.0){ qUv = vec2((m.x+0.28)/0.56, (m.y-0.08)/0.40); aci = 0.0; }
      else { qUv = vec2((-m.x+0.28)/0.56, (-m.y-0.08)/0.40); aci = 3.14159; }
    } else {
      if(m.x > 0.0){ qUv = vec2((m.y+0.28)/0.56, (m.x-0.08)/0.40); aci = 1.5708; }
      else { qUv = vec2((-m.y+0.28)/0.56, (-m.x-0.08)/0.40); aci = -1.5708; }
    }
    if(qUv.x<0.0||qUv.x>1.0||qUv.y<0.0||qUv.y>1.0){ frag = vec4(0.02, 0.01, 0.04, 1.0); return; }
    frag = vec4(isinCiz(qUv, 1.0, vec2(0.0), aci), 1.0);
    return;
  }
  if(modNo == 2){
    if(abs(vUv.x - 0.5) < 0.002){ frag = vec4(0.75, 0.52, 0.99, 1.0); return; }
    bool sol = vUv.x < 0.5;
    float ipd = sol ? -0.11 : 0.11;
    frag = vec4(isinCiz(vec2(fract(vUv.x*2.0), vUv.y), aspect*0.5, vec2(ipd,0.0), ipd*0.35), 1.0);
    return;
  }
  if(modNo == 3){
    float idx = floor(vUv.y * 4.0) * 4.0 + floor(vUv.x * 4.0);
    float aci = ((idx / 15.0) - 0.5) * 0.78;
    frag = vec4(isinCiz(fract(vUv * 4.0), aspect, vec2(aci * 0.4, 0.0), aci), 1.0);
    return;
  }
  frag = vec4(isinCiz(vUv, aspect, vec2(0.0), 0.0), 1.0);
}`;

    function sh(tip, kod) {
      const s = gl.createShader(tip);
      gl.shaderSource(s, kod);
      gl.compileShader(s);
      return s;
    }
    const prog = gl.createProgram();
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, vs));
    gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, fs));
    gl.linkProgram(prog);
    const vao = gl.createVertexArray();
    const u1 = gl.getUniformLocation(prog, "uResTimeMod");
    const u2 = gl.getUniformLocation(prog, "uCamHead");
    const u3 = gl.getUniformLocation(prog, "uTintDispW4");

    return {
      gl,
      ad: "WebGL2 GLSL 3.00 4B Hacimsel Işın Yürütme",
      ciz(ms) {
        gl.viewport(0, 0, cv.width, cv.height);
        gl.useProgram(prog);
        gl.bindVertexArray(vao);
        gl.uniform4f(u1, cv.width, cv.height, ms * 0.001, durum.mod);
        gl.uniform4f(u2, durum.yaw, durum.pitch, durum.headX, durum.headY);
        gl.uniform4f(u3, durum.renk[0], durum.renk[1], durum.dispersiyon, durum.w4d);
        gl.drawArrays(gl.TRIANGLES, 0, 6);
      }
    };
  }

  async function baslat() {
    alanKimligiUygula();
    const cv = document.getElementById("holoStage");
    if (!cv) return;

    function boyutla() {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      cv.width = Math.max(1, Math.floor(window.innerWidth * dpr));
      cv.height = Math.max(1, Math.floor(window.innerHeight * dpr));
    }
    boyutla();
    window.addEventListener("resize", boyutla);

    // WebXR immersive-ar destegini olc
    const xrRozet = document.getElementById("rozetXr");
    if (navigator.xr && navigator.xr.isSessionSupported) {
      try {
        durum.xrDestek = await navigator.xr.isSessionSupported("immersive-ar");
      } catch (_e) { durum.xrDestek = false; }
    }
    if (xrRozet) {
      xrRozet.textContent = durum.xrDestek ? "WebXR AR: Hazır ✓" : "AR Ötesi: 4-Mod Işık Alanı ✓";
      xrRozet.classList.add("canli");
    }

    // Once WebGPU, yoksa WebGL2 (?gl2=1 parametresiyle WebGL2 yedegi dogrudan olculebilir)
    const zorlaGl2 = window.location.search.indexOf("gl2=1") !== -1;
    let motor = zorlaGl2 ? null : await deneWebGPU(cv);
    if (!motor) motor = deneWebGL2(cv);
    const gpuRozet = document.getElementById("rozetGpu");
    if (gpuRozet && motor) {
      gpuRozet.textContent = motor.ad;
      gpuRozet.classList.add("canli");
    }

    // Surukleme + Jiroskop + Imlec Kooima Paralaksi
    let surukle = false, sx = 0, sy = 0;
    cv.addEventListener("pointerdown", (e) => { surukle = true; sx = e.clientX; sy = e.clientY; });
    window.addEventListener("pointerup", () => { surukle = false; });
    window.addEventListener("pointermove", (e) => {
      const nx = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2.0;
      const ny = (0.5 - e.clientY / Math.max(1, window.innerHeight)) * 2.0;
      if (!durum.kameraAcik) {
        durum.headX += (nx * 0.55 - durum.headX) * 0.14;
        durum.headY += (ny * 0.45 - durum.headY) * 0.14;
      }
      if (surukle) {
        durum.yaw += (e.clientX - sx) * 0.007;
        durum.pitch = Math.max(-1.1, Math.min(1.1, durum.pitch + (e.clientY - sy) * 0.007));
        sx = e.clientX; sy = e.clientY;
      }
    });
    window.addEventListener("deviceorientation", (e) => {
      if (e.gamma !== null && e.beta !== null && !durum.kameraAcik) {
        durum.headX = Math.max(-1, Math.min(1, e.gamma / 35));
        durum.headY = Math.max(-1, Math.min(1, (45 - e.beta) / 35));
      }
    });
    window.addEventListener("keydown", (e) => {
      if (e.key === "1") modSec(0);
      else if (e.key === "2") modSec(1);
      else if (e.key === "3") modSec(2);
      else if (e.key === "4") modSec(3);
      else if (e.key === "ArrowLeft") durum.yaw -= 0.12;
      else if (e.key === "ArrowRight") durum.yaw += 0.12;
    });

    function modSec(yeniMod) {
      durum.mod = yeniMod;
      document.body.classList.toggle("piramit-aktif", yeniMod === 1);
      document.querySelectorAll("[data-mod]").forEach((b) => {
        b.classList.toggle("secili", Number(b.getAttribute("data-mod")) === yeniMod);
      });
    }

    document.querySelectorAll("[data-mod]").forEach((b) => {
      b.addEventListener("click", () => modSec(Number(b.getAttribute("data-mod"))));
    });

    const rngW4 = document.getElementById("rngW4");
    if (rngW4) rngW4.addEventListener("input", () => { durum.w4d = Number(rngW4.value) / 100 * 3.14; });
    const rngDisp = document.getElementById("rngDisp");
    if (rngDisp) rngDisp.addEventListener("input", () => { durum.dispersiyon = Number(rngDisp.value) / 100; });

    const btnKamera = document.getElementById("btnKamera");
    if (btnKamera) btnKamera.addEventListener("click", kameraTakibiAc);
    const btnSes = document.getElementById("btnSes");
    if (btnSes) btnSes.addEventListener("click", sesAcKapat);

    const btnAr = document.getElementById("btnWebXr");
    if (btnAr) {
      btnAr.addEventListener("click", async () => {
        if (durum.xrDestek && navigator.xr) {
          try {
            const gl2 = cv.getContext("webgl2", { xrCompatible: true });
            const oturum = await navigator.xr.requestSession("immersive-ar", { optionalFeatures: ["local-floor", "hit-test"] });
            if (gl2 && window.XRWebGLLayer) {
              oturum.updateRenderState({ baseLayer: new window.XRWebGLLayer(oturum, gl2) });
            }
          } catch (_e) { modSec(1); }
        } else {
          modSec(1);
        }
      });
    }

    // 12-Bant spektral cubuk (saf DOM dugum uretimi)
    const bantKutu = document.getElementById("bantCubuk");
    if (bantKutu) {
      BANTLAR_12.forEach((b, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "bant-hucre " + b.cls + (idx === 1 ? " secili" : "");
        btn.textContent = b.ad;
        btn.addEventListener("click", () => {
          durum.renk = b.rgb;
          sesGuncelle(b.hz);
          bantKutu.querySelectorAll(".bant-hucre").forEach((x) => x.classList.remove("secili"));
          btn.classList.add("secili");
        });
        bantKutu.appendChild(btn);
      });
    }

    function dongu(ms) {
      if (motor) motor.ciz(ms);
      if (durum.sesAcik && panner) {
        const aci = ms * 0.0012 + durum.yaw;
        panner.setPosition(Math.cos(aci) * 1.8, Math.sin(ms * 0.0007) * 0.5, Math.sin(aci) * 1.8);
      }
      window.requestAnimationFrame(dongu);
    }
    window.requestAnimationFrame(dongu);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", baslat);
  } else {
    baslat();
  }
})();
