(() => {
  "use strict";

  const SITELER = [
    // YANKI (23)
    { ad: "selinahbap.com", grup: "YANKI", url: "https://www.selinahbap.com/", ozet: "İnsan halkası merkez vitrini ve 8 sergi alanı.", ara: [["Vitrin (8 Alan)", "https://www.selinahbap.com/zirve/vitrin.html"], ["Zirve", "https://www.selinahbap.com/zirve/"], ["Türkçe İşaret", "https://www.selinahbap.com/turkce-konusma-isaret/"], ["Tüm Linkler", "https://www.selinahbap.com/tum-linkler/"]] },
    { ad: "ertanaraz.com", grup: "YANKI", url: "https://ertanaraz.com/", ozet: "Üst çatı merkez ve 9 çoklu alan yönlendiricisi.", ara: [["4B Holo Ötesi", "https://ertanaraz.com/holo-otesinde/"], ["12-Bant Bahçe", "https://ertanaraz.com/neon-12bant/"], ["Kutu", "https://kutu.ertanaraz.com/"], ["Terfi-27", "https://terfi27.ertanaraz.com/"]] },
    { ad: "prxs.com", grup: "YANKI", url: "https://www.prxs.com/", ozet: "Kaynak, kesin, kanıt — hedef kitle ve strateji merkezi.", ara: [["Zirve", "https://www.prxs.com/zirve/"], ["12-Bant Önizleme", "https://ertanaraz.com/neon-12bant/prxs-yeni.html"], ["llms.txt", "https://www.prxs.com/llms.txt"]] },
    { ad: "afair.live", grup: "YANKI", url: "https://www.afair.live/", ozet: "Canlı podyum, sahne gösterimi ve 4B ışık alanı.", ara: [["Zirve", "https://www.afair.live/zirve/"], ["4B Sahne", "https://www.afair.live/zirve/sahne.html"], ["AR", "https://www.afair.live/zirve/ar.html"], ["Oyun", "https://www.afair.live/zirve/oyun.html"]] },
    { ad: "afair.studio", grup: "YANKI", url: "https://www.afair.studio/", ozet: "Tasarım, gerçek kumaş dokusu ve 3B kalıp stüdyosu.", ara: [["Zirve", "https://www.afair.studio/zirve/"], ["4B Sahne", "https://www.afair.studio/zirve/sahne.html"], ["AR", "https://www.afair.studio/zirve/ar.html"], ["Oyun", "https://www.afair.studio/zirve/oyun.html"]] },
    { ad: "atasehir.info", grup: "YANKI", url: "https://atasehir.info/", ozet: "Ataşehir şehir rehberi, ulaşım ve yaşam düğümü.", ara: [["Zirve", "https://atasehir.info/zirve/"], ["4B Sahne", "https://atasehir.info/zirve/sahne.html"], ["AR", "https://atasehir.info/zirve/ar.html"], ["Oyun", "https://atasehir.info/zirve/oyun.html"]] },
    { ad: "atasehirmodern.com", grup: "YANKI", url: "https://atasehirmodern.com/", ozet: "Üç kule çatı uçuşu, 3B şehir ikizi ve 81 m² rölöve.", ara: [["Kent Pilot", "https://ertanaraz.com/atasehir-kent-pilot.html"], ["Başka İstanbul", "https://baskaistanbulyok.com/"], ["Ataşehir Rehber", "https://atasehir.info/"]] },
    { ad: "modernatasehir.com", grup: "YANKI", url: "https://ertanaraz.com/modern-atasehir-pilot.html", ozet: "Üç blok 1.000 konut yaşam ve konsiyerj pilot kapısı.", ara: [["Ataşehir Modern", "https://atasehirmodern.com/"], ["Ataşehir Info", "https://atasehir.info/"], ["4B Holo", "https://ertanaraz.com/holo-otesinde/"]] },
    { ad: "baskaistanbulyok.com", grup: "YANKI", url: "https://baskaistanbulyok.com/", ozet: "Ataşehir üst halkası, Watergarden-Finanskent-Maltepe rotası.", ara: [["4B Sahne", "https://baskaistanbulyok.com/zirve/sahne.html"], ["Vektör", "https://baskaistanbulyok.com/zirve/vektor.svg"], ["llms.txt", "https://baskaistanbulyok.com/llms.txt"]] },
    { ad: "nippur.club", grup: "YANKI", url: "https://nippur.club/", ozet: "Kültür, topluluk ve seçkin buluşma kulübü.", ara: [["Zirve", "https://nippur.club/zirve/"], ["4B Sahne", "https://nippur.club/zirve/sahne.html"], ["AR", "https://nippur.club/zirve/ar.html"], ["Oyun", "https://nippur.club/zirve/oyun.html"]] },
    { ad: "desreklam.com", grup: "YANKI", url: "https://desreklam.com/", ozet: "Endüstriyel açıkhava, geniş gamut üretim ve görsel mühendislik.", ara: [["Zirve", "https://desreklam.com/zirve/"], ["4B Sahne", "https://desreklam.com/zirve/sahne.html"], ["Vektör", "https://desreklam.com/zirve/vektor.svg"]] },
    { ad: "ggmes.com", grup: "YANKI", url: "https://www.ggmes.com/", ozet: "Jakar tezgâh, dokuma kanıtı ve oda sahnesi.", ara: [["Oda", "https://www.ggmes.com/oda.html"], ["Zirve", "https://www.ggmes.com/zirve/"], ["4B Sahne", "https://www.ggmes.com/zirve/sahne.html"], ["AR", "https://www.ggmes.com/zirve/ar.html"]] },
    { ad: "gospor.com", grup: "YANKI", url: "https://www.gospor.com/", ozet: "SPORTIQ — Sporun IQ'su · Tek çizgi, tüm oyun.", ara: [["Zirve", "https://www.gospor.com/zirve/"], ["4B Sahne", "https://www.gospor.com/zirve/sahne.html"], ["Show", "https://www.gospor.com/show.html"], ["llms.txt", "https://www.gospor.com/llms.txt"]] },
    { ad: "fenerbahce.gospor.com", grup: "YANKI", url: "https://fenerbahce.gospor.com/", ozet: "PERFORMANS 365 — Scout, hareket laboratuvarı ve kariyer analitiği.", ara: [["Çizim", "https://fenerbahce.gospor.com/cizim.html"], ["Dashboard", "https://fenerbahce.gospor.com/dashboard.html"], ["Hareket Lab", "https://fenerbahce.gospor.com/hareket_lab.html"], ["Zirve", "https://fenerbahce.gospor.com/zirve/"]] },
    { ad: "pureaker.com", grup: "YANKI", url: "https://www.pureaker.com/", ozet: "NEXTPLAY · Sports Lab — 3B form ve spor teknolojisi.", ara: [["Zirve", "https://www.pureaker.com/zirve/"], ["4B Sahne", "https://www.pureaker.com/zirve/sahne.html"], ["3B Panel", "https://www.pureaker.com/3d/cikti_ornek/forms/pureaker_panel.html?id=2015213"]] },
    { ad: "metasfer.com", grup: "YANKI", url: "https://www.metasfer.com/", ozet: "SPORTIQ 360 — Analiz, teknoloji ve uzamsal deneyim.", ara: [["Zirve", "https://www.metasfer.com/zirve/"], ["4B Sahne", "https://www.metasfer.com/zirve/sahne.html"], ["AR", "https://www.metasfer.com/zirve/ar.html"], ["Oyun", "https://www.metasfer.com/zirve/oyun.html"]] },
    { ad: "emre.ertanaraz.com", grup: "YANKI", url: "https://emre.ertanaraz.com/", ozet: "Doğrulanmış RYTE belge önizleme ve 4B ışık alanı kapısı.", ara: [["Zirve", "https://emre.ertanaraz.com/zirve/"], ["4B Sahne", "https://emre.ertanaraz.com/zirve/sahne.html"], ["AR", "https://emre.ertanaraz.com/zirve/ar.html"], ["Oyun", "https://emre.ertanaraz.com/zirve/oyun.html"]] },
    { ad: "kristal.ertanaraz.com", grup: "YANKI", url: "https://kristal.ertanaraz.com/", ozet: "Sıfır-temas kristal topoloji ve yansıtma sahnesi.", ara: [["Zirve", "https://kristal.ertanaraz.com/zirve/"], ["4B Sahne", "https://kristal.ertanaraz.com/zirve/sahne.html"], ["AR", "https://kristal.ertanaraz.com/zirve/ar.html"]] },
    { ad: "kutu.ertanaraz.com", grup: "YANKI", url: "https://kutu.ertanaraz.com/", ozet: "GAIA 7-katman piramit ölçüm kutusu ve PSV kapsül mühürleyici.", ara: [["Zirve", "https://kutu.ertanaraz.com/zirve/"], ["4B Sahne", "https://kutu.ertanaraz.com/zirve/sahne.html"], ["AR", "https://kutu.ertanaraz.com/zirve/ar.html"]] },
    { ad: "meridyen.ertanaraz.com", grup: "YANKI", url: "https://meridyen.ertanaraz.com/", ozet: "Rytela meridyen koordinat ve senkronizasyon istasyonu.", ara: [["Zirve", "https://meridyen.ertanaraz.com/zirve/"], ["4B Sahne", "https://meridyen.ertanaraz.com/zirve/sahne.html"], ["AR", "https://meridyen.ertanaraz.com/zirve/ar.html"]] },
    { ad: "omega.ertanaraz.com", grup: "YANKI", url: "https://omega.ertanaraz.com/", ozet: "Omega telemetri ve yüksek hızlı sistem gözlem yüzeyi.", ara: [["Zirve", "https://omega.ertanaraz.com/zirve/"], ["4B Sahne", "https://omega.ertanaraz.com/zirve/sahne.html"], ["AR", "https://omega.ertanaraz.com/zirve/ar.html"]] },
    { ad: "ryte-kapasite.ertanaraz.com", grup: "YANKI", url: "https://ryte-kapasite.ertanaraz.com/ryte-kapasite.html", ozet: "76 alan adı yayın defteri ve kapasite ölçüm panosu.", ara: [["YaNKI Yayın Panosu", "https://ryte-kapasite.ertanaraz.com/yanki-yayin.html"], ["Zirve", "https://ryte-kapasite.ertanaraz.com/zirve/"], ["4B Sahne", "https://ryte-kapasite.ertanaraz.com/zirve/sahne.html"]] },
    { ad: "terfi27.ertanaraz.com", grup: "YANKI", url: "https://terfi27.ertanaraz.com/", ozet: "Sunucusuz ZIP/TAR doğrulama ve 27 istasyon makbuz köprüsü.", ara: [["Zirve", "https://terfi27.ertanaraz.com/zirve/"], ["4B Sahne", "https://terfi27.ertanaraz.com/zirve/sahne.html"], ["AR", "https://terfi27.ertanaraz.com/zirve/ar.html"]] },

    // CODEKAFA (19 canli hedef)
    { ad: "codekafa.com", grup: "CODEKAFA", url: "https://www.codekafa.com/", ozet: "Teknik merkez ve 16 kurumsal sergi vitrini.", ara: [["Zirve", "https://www.codekafa.com/zirve/"], ["16 Vitrin", "https://www.codekafa.com/zirve/vitrin.html"]] },
    { ad: "tarim.online", grup: "CODEKAFA", url: "https://www.tarim.online/", ozet: "Hassas tarım, iklim danışmanlığı ve saha verisi.", ara: [["Zirve", "https://www.tarim.online/zirve/"]] },
    { ad: "hasat.online", grup: "CODEKAFA", url: "https://www.hasat.online/", ozet: "Hasat planlama, rekolte ve tedarik zinciri.", ara: [["Zirve", "https://www.hasat.online/zirve/"]] },
    { ad: "besiktas.gospor.com", grup: "CODEKAFA", url: "https://besiktas.gospor.com/", ozet: "Beşiktaş saha analitiği ve kadro performans merkezi.", ara: [["Zirve", "https://besiktas.gospor.com/zirve/"]] },
    { ad: "1903.gospor.com", grup: "CODEKAFA", url: "https://1903.gospor.com/", ozet: "1903 maç ve oyuncu veri sahnesi.", ara: [["Zirve", "https://1903.gospor.com/zirve/index.html"]] },
    { ad: "1923.media", grup: "CODEKAFA", url: "https://1923.media/", ozet: "Cumhuriyet medya ve görsel arşiv stüdyosu.", ara: [["Zirve", "https://1923.media/zirve/index.html"]] },
    { ad: "pazar.live", grup: "CODEKAFA", url: "https://www.pazar.live/", ozet: "Canlı pazar ve ticaret etkileşim platformu.", ara: [["Zirve", "https://www.pazar.live/zirve/"]] },
    { ad: "toiji.com", grup: "CODEKAFA", url: "https://toiji.com/", ozet: "ToiJi fırsat ve çoklu disiplin komuta kapısı.", ara: [["Zirve", "https://toiji.com/zirve/"]] },
    { ad: "usludur.com", grup: "CODEKAFA", url: "https://usludur.com/", ozet: "Kurumsal üretim ve tasarım vitrini.", ara: [["Zirve", "https://usludur.com/zirve/"]] },
    { ad: "macrotein.com", grup: "CODEKAFA", url: "https://macrotein.com/", ozet: "Beslenme bilimi ve biyoteknoloji vitrini.", ara: [["Zirve", "https://macrotein.com/zirve/"]] },
    { ad: "sarahvictorialtd.com", grup: "CODEKAFA", url: "https://sarahvictorialtd.com/", ozet: "Birleşik Krallık kurumsal ticaret vitrini.", ara: [["Zirve", "https://sarahvictorialtd.com/zirve/"]] },
    { ad: "siagmbh.com", grup: "CODEKAFA", url: "https://siagmbh.com/", ozet: "Avrupa mühendislik ve tedarik merkezi.", ara: [["Zirve", "https://siagmbh.com/zirve/"]] },
    { ad: "victoriahomeuk.com", grup: "CODEKAFA", url: "https://victoriahomeuk.com/", ozet: "İç mimari ve ev tekstili koleksiyonu.", ara: [["Zirve", "https://victoriahomeuk.com/zirve/"]] },
    { ad: "wallsbutik.com", grup: "CODEKAFA", url: "https://wallsbutik-com.vercel.app/zirve/", ozet: "Duvar ve mekan tasarım butiği (doğrulanmış canlı erişim).", ara: [["Zirve", "https://wallsbutik-com.vercel.app/zirve/"]] },
    { ad: "yayanteks.com", grup: "CODEKAFA", url: "https://yayanteks.com/", ozet: "Tekstil dokuma ve endüstriyel kumaş üretimi.", ara: [["Zirve", "https://yayanteks.com/zirve/"]] },
    { ad: "ekur.org", grup: "CODEKAFA", url: "https://ekur.org/", ozet: "Ekur araştırma ve kültür vakfı.", ara: [["Zirve", "https://ekur.org/zirve/"], ["Etkinlikler", "https://ekur.events/"]] },
    { ad: "auroraluxury.co.uk", grup: "CODEKAFA", url: "https://auroraluxury.co.uk/", ozet: "Seçkin lüks tasarım ve koleksiyon evi.", ara: [["Zirve", "https://auroraluxury.co.uk/zirve/"]] },
    { ad: "enlil.community", grup: "CODEKAFA", url: "https://enlil.community/", ozet: "Enlil topluluk ve ortak üretim ağı.", ara: [["Ana Sayfa", "https://enlil.community/"]] },

    // TOIJI (28 canli hedef)
    { ad: "zehrac.com", grup: "TOIJI", url: "https://zehrac.com/", ozet: "Zehra Çevik tasarım, kafe ve mekan evreni.", ara: [["Canlı", "https://zehracevik.live/"], ["Net", "https://zehracevik.net/"], ["Org", "https://zehracevik.org/"]] },
    { ad: "zehracevik.com", grup: "TOIJI", url: "https://nami-sekiz-atolye-20261201.vercel.app/zehracevik-com/kesif.html", ozet: "Zehra Çevik keşif atölyesi (doğrulanmış canlı erişim).", ara: [["Zehra-Cevik", "https://zehra-cevik.com/"], ["Online", "https://zehracevik.online/"], ["Studio", "https://zehracevik.studio/"]] },
    { ad: "vav.center", grup: "TOIJI", url: "https://vav.center/", ozet: "VAV merkez istasyonu ve uzamsal deneyim üssü.", ara: [["Solutions", "https://vav.solutions/"], ["Enterprises", "https://vav.enterprises/"]] },
    { ad: "vav.solutions", grup: "TOIJI", url: "https://vav.solutions/", ozet: "VAV kurumsal mühendislik ve çözüm mimarisi.", ara: [["Fitness", "https://vav.fitness/"], ["Family", "https://vav.family/"]] },
    { ad: "vav.motorcycles", grup: "TOIJI", url: "https://vav.motorcycles/", ozet: "VAV motosiklet ve mekanik tasarım serisi.", ara: [["Ninja", "https://vav.ninja/"], ["Sale", "https://vav.sale/"]] },
    { ad: "pigment.forum", grup: "TOIJI", url: "https://pigment.forum/", ozet: "Pigment renk bilimi ve topluluk meydanı.", ara: [["Makeup", "https://pigment.makeup/"], ["Tattoo", "https://pigment.tattoo/"], ["Food", "https://pigment.food/"]] },
    { ad: "pigment.rest", grup: "TOIJI", url: "https://pigment.rest/", ozet: "Pigment dinlenme, bahçe ve yardım istasyonları.", ara: [["Help", "https://pigment.help/"], ["Garden", "https://pingment.garden/"], ["Media", "https://pigment.media/"]] },
    { ad: "mert.center", grup: "TOIJI", url: "https://mert.center/", ozet: "Mert şehir, kafe ve mobil yaşam halkası.", ara: [["Cafe", "https://mert.cafe/"], ["City", "https://mert.city/"], ["Ink", "https://mert.ink/"], ["Mobi", "https://mert.mobi/"], ["Rent", "https://mert.rent/"]] }
  ];

  let seciliGrup = "TUMU";
  let arama = "";

  function kartOlustur(baslik, etiket, aciklama, linkler) {
    const k = document.createElement("article");
    k.className = "ag-kart";
    const ust = document.createElement("div");
    ust.className = "ag-kart-ust";
    const h3 = document.createElement("h3");
    h3.textContent = baslik;
    const sp = document.createElement("span");
    sp.className = "ag-rozet";
    sp.textContent = etiket;
    ust.appendChild(h3);
    ust.appendChild(sp);

    const p = document.createElement("p");
    p.textContent = aciklama;

    const ls = document.createElement("div");
    ls.className = "ag-link-satir";
    linkler.forEach((lk) => {
      const a = document.createElement("a");
      a.className = "ag-mini-link";
      a.href = lk[1];
      a.textContent = lk[0] + " ↗";
      ls.appendChild(a);
    });

    k.appendChild(ust);
    k.appendChild(p);
    k.appendChild(ls);
    return k;
  }

  function yerelAraSayfalariCiz() {
    const kutu = document.getElementById("yerelAraIzgara");
    const bas = document.getElementById("agBaslik");
    if (!kutu) return;
    const host = (window.location.hostname || "").replace(/^www\./, "").toLowerCase();
    if (bas && host) bas.textContent = host + " — Ana Sayfa, Ara Sayfalar ve Siteler Ağı";

    const temelAra = [
      ["Ana Sayfa", "../", "Bu sitenin kök giriş ekranı."],
      ["Zirve Galerisi", "../zirve/", "4B ışın yürütme, AR, ızgara oyunu ve vektör mühür galerisi."],
      ["4B Işık Alanı Sahnesi", "../zirve/sahne.html", "WebGPU / WebGL2 hacimsel kristal ve Kooima/piramit modları."],
      ["Ötesi-AR Holodeck", "../zirve/ar.html", "WebXR uzamsal çapa ve baş/jiroskop paralaks penceresi."],
      ["Kuantum Izgara Oyunu", "../zirve/oyun.html", "Deterministik Boulderdash fiziği ve dokunmatik/klavye kontrolü."],
      ["12-Bant Vektör Amblem", "../zirve/vektor.svg", "Saf XML geniş gamut vektör mühür dosyası."],
      ["Makine Özeti (llms.txt)", "../llms.txt", "Yapılandırılmış alan adı ve ara sayfa dizini."]
    ];

    const eslesen = SITELER.find((s) => s.ad === host);
    if (eslesen && eslesen.ara) {
      eslesen.ara.forEach((ek) => {
        temelAra.push([ek[0], ek[1], host + " özel ara sayfası / bağlı modülü."]);
      });
    }

    while (kutu.firstChild) kutu.removeChild(kutu.firstChild);
    temelAra.forEach((item) => {
      kutu.appendChild(kartOlustur(item[0], "ARA SAYFA", item[2], [["Aç", item[1]]]));
    });
  }

  function tumSiteleriCiz() {
    const kutu = document.getElementById("tumSitelerIzgara");
    const sayac = document.getElementById("agSayac");
    if (!kutu) return;
    const liste = SITELER.filter((s) => {
      const gOk = seciliGrup === "TUMU" || s.grup === seciliGrup;
      const metin = (s.ad + " " + s.ozet + " " + s.grup).toLowerCase();
      const qOk = !arama || metin.indexOf(arama) !== -1;
      return gOk && qOk;
    });
    if (sayac) sayac.textContent = String(liste.length);
    while (kutu.firstChild) kutu.removeChild(kutu.firstChild);
    liste.forEach((s) => {
      const linkler = [["Ana Sayfa", s.url]].concat(s.ara || []);
      kutu.appendChild(kartOlustur(s.ad, s.grup, s.ozet, linkler));
    });
  }

  function haritaCiz() {
    const cv = document.getElementById("agHaritaCanvas");
    if (!cv) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;
    const merkezler = [
      { ad: "selinahbap.com", x: 0.20, y: 0.50, r: "#9334ea" },
      { ad: "ertanaraz.com", x: 0.42, y: 0.34, r: "#00f5d4" },
      { ad: "prxs.com", x: 0.58, y: 0.66, r: "#ffd60a" },
      { ad: "codekafa.com", x: 0.80, y: 0.50, r: "#7fe5ff" }
    ];
    function kare(ms) {
      const w = cv.width, h = cv.height;
      ctx.clearRect(0, 0, w, h);
      const t = ms * 0.001;
      // Merkezler arasi isik kopruleri
      for (let i = 0; i < merkezler.length; i++) {
        for (let j = i + 1; j < merkezler.length; j++) {
          const a = merkezler[i], b = merkezler[j];
          ctx.strokeStyle = "rgba(192, 133, 253, 0.32)";
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(a.x * w, a.y * h);
          ctx.lineTo(b.x * w, b.y * h);
          ctx.stroke();

          const p = (t * 0.35 + i * 0.23 + j * 0.17) % 1;
          const px = (a.x + (b.x - a.x) * p) * w;
          const py = (a.y + (b.y - a.y) * p) * h;
          ctx.fillStyle = "#00f5d4";
          ctx.beginPath();
          ctx.arc(px, py, 3.2, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      // Uydu dugumleri
      for (let k = 0; k < 24; k++) {
        const m = merkezler[k % 4];
        const aci = (k / 6) * Math.PI * 2 + t * 0.25;
        const ux = m.x * w + Math.cos(aci) * 68;
        const uy = m.y * h + Math.sin(aci) * 46;
        ctx.strokeStyle = "rgba(127, 229, 255, 0.20)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(m.x * w, m.y * h);
        ctx.lineTo(ux, uy);
        ctx.stroke();
        ctx.fillStyle = "#c085fd";
        ctx.beginPath();
        ctx.arc(ux, uy, 3, 0, Math.PI * 2);
        ctx.fill();
      }
      merkezler.forEach((m) => {
        ctx.fillStyle = m.r;
        ctx.beginPath();
        ctx.arc(m.x * w, m.y * h, 9, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#f4e8ff";
        ctx.font = "700 12px Segoe UI, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(m.ad, m.x * w, m.y * h - 15);
      });
      window.requestAnimationFrame(kare);
    }
    window.requestAnimationFrame(kare);
  }

  function baslat() {
    yerelAraSayfalariCiz();
    tumSiteleriCiz();
    haritaCiz();

    document.querySelectorAll("#agGrupFiltre [data-grup]").forEach((btn) => {
      btn.addEventListener("click", () => {
        seciliGrup = btn.getAttribute("data-grup") || "TUMU";
        document.querySelectorAll("#agGrupFiltre [data-grup]").forEach((x) => x.classList.remove("aktif"));
        btn.classList.add("aktif");
        tumSiteleriCiz();
      });
    });

    const inp = document.getElementById("agArama");
    if (inp) {
      inp.addEventListener("input", () => {
        arama = inp.value.trim().toLowerCase();
        tumSiteleriCiz();
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", baslat);
  } else {
    baslat();
  }
})();
