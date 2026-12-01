(() => {
  "use strict";

  const OZEL_ARA = {
    "selinahbap.com": [["8 Sergi Vitrin", "/zirve/vitrin.html"], ["Türkçe İşaret", "/turkce-konusma-isaret/"], ["Tüm Linkler", "/tum-linkler/"]],
    "ertanaraz.com": [["4B Holo", "/holo-otesinde/"], ["12-Bant", "/neon-12bant/"], ["Kutu", "https://kutu.ertanaraz.com/"], ["Terfi-27", "https://terfi27.ertanaraz.com/"]],
    "fenerbahce.gospor.com": [["Çizim", "/cizim.html"], ["Dashboard", "/dashboard.html"], ["Hareket Lab", "/hareket_lab.html"], ["Koleksiyon", "/koleksiyon.html"]],
    "gospor.com": [["Show", "/show.html"], ["Tek Çizgi 360", "/tek-cizgi-360/"], ["Fenerbahçe 365", "https://fenerbahce.gospor.com/"]],
    "ggmes.com": [["Oda Sahnesi", "/oda.html"]],
    "pureaker.com": [["3B Panel", "/3d/cikti_ornek/forms/pureaker_panel.html?id=2015213"]],
    "afair.live": [["Afair Studio", "https://www.afair.studio/"], ["Ataşehir Modern", "https://atasehirmodern.com/"]],
    "afair.studio": [["Afair Live", "https://www.afair.live/"], ["Selin Ahbap", "https://www.selinahbap.com/"]]
  };

  function kur() {
    if (document.getElementById("agYuzenKapsul")) return;
    const host = (window.location.hostname || "").replace(/^www\./, "").toLowerCase();
    const kapsul = document.createElement("nav");
    kapsul.id = "agYuzenKapsul";
    kapsul.className = "ag-yuzen-kapsul";
    kapsul.setAttribute("aria-label", "Ara sayfalar ve siteler arası canlı ağ");

    const tetik = document.createElement("button");
    tetik.type = "button";
    tetik.className = "ag-yuzen-tetik";
    tetik.textContent = "🧭 Ara Sayfalar & Siteler Ağı";

    const menu = document.createElement("div");
    menu.className = "ag-yuzen-menu";
    menu.hidden = true;

    function bolumEkle(baslikMetni, baglar) {
      const b = document.createElement("div");
      b.className = "ag-yuzen-baslik";
      b.textContent = baslikMetni;
      const g = document.createElement("div");
      g.className = "ag-yuzen-grup";
      baglar.forEach((x) => {
        const a = document.createElement("a");
        a.className = "ag-yuzen-bag";
        a.href = x[1];
        a.textContent = x[0];
        g.appendChild(a);
      });
      menu.appendChild(b);
      menu.appendChild(g);
    }

    const araBaglar = [
      ["Ağ Köprüsü (Tüm Siteler)", "/ag-koprusu/"],
      ["Zirve Galerisi", "/zirve/"],
      ["4B Sahne", "/zirve/sahne.html"],
      ["Ötesi-AR", "/zirve/ar.html"],
      ["Izgara Oyunu", "/zirve/oyun.html"],
      ["llms.txt", "/llms.txt"]
    ].concat(OZEL_ARA[host] || []);

    const merkezBaglar = [
      ["selinahbap.com", "https://www.selinahbap.com/"],
      ["codekafa.com", "https://www.codekafa.com/"],
      ["ertanaraz.com", "https://ertanaraz.com/"],
      ["prxs.com", "https://www.prxs.com/"],
      ["afair.live", "https://www.afair.live/"],
      ["afair.studio", "https://www.afair.studio/"],
      ["gospor.com", "https://www.gospor.com/"],
      ["zehrac.com", "https://zehrac.com/"],
      ["vav.center", "https://vav.center/"],
      ["pigment.forum", "https://pigment.forum/"]
    ];

    bolumEkle("Bu Sitenin Ara Sayfaları", araBaglar);
    bolumEkle("Ekosistemler Arası Doğrudan Geçiş", merkezBaglar);

    tetik.addEventListener("click", () => {
      menu.hidden = !menu.hidden;
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") menu.hidden = true;
    });

    kapsul.appendChild(menu);
    kapsul.appendChild(tetik);
    document.body.appendChild(kapsul);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", kur);
  } else {
    kur();
  }
})();
