(() => {
  'use strict';
  document.querySelectorAll('[data-ag-search]').forEach((inp) => {
    const targetId = inp.getAttribute('data-ag-search');
    const countId = inp.getAttribute('data-ag-count');
    const container = document.getElementById(targetId);
    const countEl = countId ? document.getElementById(countId) : null;
    if (!container) return;
    const items = Array.from(container.querySelectorAll('.ag-kart'));
    const run = () => {
      const q = (inp.value || '').toLocaleLowerCase('tr').trim();
      let vis = 0;
      items.forEach((el) => {
        const match = !q || el.textContent.toLocaleLowerCase('tr').includes(q);
        el.hidden = !match;
        if (match) vis += 1;
      });
      if (countEl) countEl.textContent = vis + ' bağlantı gösteriliyor';
    };
    inp.addEventListener('input', run);
    run();
  });
})();
