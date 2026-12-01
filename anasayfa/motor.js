(() => {
  "use strict";
  const $ = (id) => document.getElementById(id);
  const BANDS = [
    ["B01","b01",[0.08,0.06,0.14],395],["B02","b02",[0.18,0.16,0.28],415],
    ["B03","b03",[0.36,0.34,0.48],440],["B04","b04",[0.74,0.72,0.82],465],
    ["B05","b05",[0.85,0.12,0.22],645],["B06","b06",[0.94,0.29,0.17],610],
    ["B07","b07",[0.90,0.18,0.54],425],["B08","b08",[0.96,0.60,0.76],435],
    ["B09","b09",[0.12,0.31,0.85],460],["B10","b10",[0.00,0.55,0.60],495],
    ["B11","b11",[0.22,0.74,0.97],480],["B12","b12",[0.96,0.72,0.00],580]
  ];
  let activeRgb = [0.58, 0.20, 0.92];
  let mx = 0.5, my = 0.4;

  function initShader() {
    const cv = $("claude-tuval");
    if (!cv) return;
    const gl = cv.getContext("webgl2") || cv.getContext("webgl");
    if (!gl) return;
    const vs = "attribute vec2 p;void main(){gl_Position=vec4(p,0.0,1.0);}";
    const fs = "precision mediump float;uniform vec2 r;uniform float t;uniform vec2 m;uniform vec3 c;" +
      "void main(){vec2 uv=gl_FragCoord.xy/r;float d=distance(uv,m);" +
      "float w=sin(uv.x*6.0+t*0.8)*0.22+cos(uv.y*5.0-t*0.6)*0.22;" +
      "vec3 bg=vec3(0.035,0.02,0.08);vec3 glow=mix(vec3(0.58,0.20,0.92),c,0.72);" +
      "float mask=smoothstep(0.95,0.05,d+w*0.28);gl_FragColor=vec4(bg+glow*mask*0.58,1.0);}";
    const mk = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
    const pr = gl.createProgram();
    gl.attachShader(pr, mk(gl.VERTEX_SHADER, vs));
    gl.attachShader(pr, mk(gl.FRAGMENT_SHADER, fs));
    gl.linkProgram(pr);
    gl.useProgram(pr);
    const bf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, bf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1,1,-1,-1,1,1,1]), gl.STATIC_DRAW);
    const lc = gl.getAttribLocation(pr, "p");
    gl.enableVertexAttribArray(lc);
    gl.vertexAttribPointer(lc, 2, gl.FLOAT, false, 0, 0);
    const uR = gl.getUniformLocation(pr, "r"), uT = gl.getUniformLocation(pr, "t"), uM = gl.getUniformLocation(pr, "m"), uC = gl.getUniformLocation(pr, "c");

    const fit = () => {
      cv.width = Math.max(320, Math.floor(window.innerWidth * 0.6));
      cv.height = Math.max(240, Math.floor(window.innerHeight * 0.6));
    };
    fit();
    window.addEventListener("resize", fit);
    window.addEventListener("pointermove", (e) => {
      mx = e.clientX / Math.max(1, window.innerWidth);
      my = 1.0 - e.clientY / Math.max(1, window.innerHeight);
    });
    const tick = (ms) => {
      gl.viewport(0, 0, cv.width, cv.height);
      gl.uniform2f(uR, cv.width, cv.height);
      gl.uniform1f(uT, ms * 0.001);
      gl.uniform2f(uM, mx, my);
      gl.uniform3f(uC, activeRgb[0], activeRgb[1], activeRgb[2]);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      window.requestAnimationFrame(tick);
    };
    window.requestAnimationFrame(tick);
  }

  async function probeGpu() {
    const el = $("gpu-durum");
    if (!el) return;
    if (navigator.gpu && navigator.gpu.requestAdapter) {
      try {
        const ad = await navigator.gpu.requestAdapter();
        if (ad) { el.textContent = "GPU: WebGPU Hazır + WebGL2 Aktif"; return; }
      } catch (_e) { /* fallback */ }
    }
    el.textContent = "GPU: WebGL2 Aktif";
  }

  function initBands() {
    const bar = $("claude-bantlar");
    if (!bar) return;
    const defCode = bar.dataset.bant || "B07";
    const nmEl = $("science-nm");
    BANDS.forEach(([kod, cls, rgb, nm]) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "bant-dugme " + cls + (kod === defCode ? " secili" : "");
      btn.textContent = kod;
      if (kod === defCode) {
        activeRgb = rgb;
        if (nmEl) nmEl.textContent = nm + " nm (" + kod + ")";
      }
      btn.addEventListener("click", () => {
        activeRgb = rgb;
        bar.querySelectorAll(".bant-dugme").forEach((b) => b.classList.toggle("secili", b === btn));
        if (nmEl) nmEl.textContent = nm + " nm (" + kod + ")";
      });
      bar.appendChild(btn);
    });
  }

  async function initMesh() {
    const grid = $("ag-kartlar");
    if (!grid) return;
    let all = [];
    let activeGate = "HEPSI";
    const search = $("ag-ara");
    try {
      const r = await fetch("./ag.json", { cache: "no-store" });
      const d = await r.json();
      all = d.siteler || [];
      const sayac = $("science-ag-sayi");
      if (sayac) sayac.textContent = all.length + " Canlı Alan Adı";
    } catch (_e) {
      return;
    }
    const draw = () => {
      const q = (search ? search.value : "").trim().toLowerCase();
      while (grid.firstChild) grid.removeChild(grid.firstChild);
      const list = all.filter((s) => {
        if (activeGate !== "HEPSI" && s.kapi !== activeGate) return false;
        if (!q) return true;
        return (s.domain + " " + s.baslik + " " + s.ozet + " " + s.grup).toLowerCase().includes(q);
      });
      for (const s of list) {
        const a = document.createElement("a");
        a.className = "kart";
        a.href = s.anasayfa_url || s.url;
        if (a.href.startsWith("http")) { a.target = "_blank"; a.rel = "noopener"; }
        const ust = document.createElement("div");
        ust.className = "kart-ust";
        const et = document.createElement("span");
        et.className = "kart-etiket";
        et.textContent = s.kapi + " · " + s.grup;
        ust.appendChild(et);
        const h3 = document.createElement("h3");
        h3.textContent = s.baslik + " (" + s.domain + ")";
        const p = document.createElement("p");
        p.textContent = s.ozet;
        a.appendChild(ust);
        a.appendChild(h3);
        a.appendChild(p);
        grid.appendChild(a);
      }
    };
    if (search) search.addEventListener("input", draw);
    document.querySelectorAll(".fbtn").forEach((b) => {
      b.addEventListener("click", () => {
        activeGate = b.dataset.kapi || "HEPSI";
        document.querySelectorAll(".fbtn").forEach((x) => x.classList.toggle("aktif", x === b));
        draw();
      });
    });
    draw();
  }

  document.addEventListener("DOMContentLoaded", () => {
    initBands();
    initShader();
    probeGpu();
    initMesh();
  });
})();
