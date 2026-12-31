(function () {
  const FILES = {
    yangon: 'data/ird_yangon.json',
    mandalay: 'data/ird_mandalay.json',
    naypyitaw: 'data/ird_naypyitaw.json'
  };
  const cache = {};
  async function loadRegion(key) {
    if (cache[key]) return cache[key];
    const res = await fetch(FILES[key]);
    if (!res.ok) throw new Error('HTTP ' + res.status);
    cache[key] = await res.json();
    return cache[key];
  }
  function fill(sel, items, placeholder) {
    sel.innerHTML = '';
    const opt0 = document.createElement('option');
    opt0.value = '';
    opt0.textContent = placeholder;
    sel.appendChild(opt0);
    items.forEach(item => {
      const o = document.createElement('option');
      o.value = item.value;
      o.textContent = item.label;
      if (item.rate !== undefined) o.dataset.rate = item.rate;
      sel.appendChild(o);
    });
  }
  function makeGroup(labelText, selectId, placeholder) {
    const div = document.createElement('div');
    div.style.marginBottom = '12px';
    const lbl = document.createElement('label');
    lbl.htmlFor = selectId;
    lbl.textContent = labelText;
    lbl.style.display = 'block';
    lbl.style.marginBottom = '6px';
    const sel = document.createElement('select');
    sel.id = selectId;
    sel.style.width = '100%';
    fill(sel, [], placeholder);
    div.appendChild(lbl);
    div.appendChild(sel);
    return { div, sel };
  }
  function init() {
    const style = document.createElement('style');
    style.textContent = '#ird-tab select, #ird-cascade-wrap select{width:100%;padding:10px 12px;border-radius:8px;border:1px solid #c9a96e;background:#0f172a;color:#f8fafc;font-size:0.95rem;margin-bottom:4px;} #ird-cascade-wrap label{color:#e2c285;font-size:0.9rem;font-weight:500;} #calc-ird-btn{width:100%;padding:12px;margin:12px 0;border-radius:8px;border:none;background:linear-gradient(135deg,#c9a96e,#a68446);color:#0f172a;font-weight:700;font-size:1rem;cursor:pointer;}';
    document.head.appendChild(style);
    const oldTsp = document.getElementById('ird-tsp');
    const oldLbl = document.getElementById('label-ird-tsp');
    const rateInput = document.getElementById('ird-rate');
    if (!oldTsp || !rateInput) return;
    const parent = oldTsp.parentNode;
    if (oldLbl) oldLbl.style.display = 'none';
    oldTsp.style.display = 'none';
    const wrap = document.createElement('div');
    wrap.id = 'ird-cascade-wrap';
    const reg = makeGroup('Region / City', 'ird-region', '-- Select Region --');
    [['yangon', 'Yangon'], ['mandalay', 'Mandalay'], ['naypyitaw', 'Nay Pyi Taw']].forEach(([v, l]) => {
      const o = document.createElement('option'); o.value = v; o.textContent = l; reg.sel.appendChild(o);
    });
    const tsp = makeGroup('Township (Official IRD Rate)', 'ird-tsp-new', '-- Select Township --');
    const ward = makeGroup('Ward / Quarter', 'ird-ward', '-- Select Ward --');
    const street = makeGroup('Street / Zone (Official IRD Rate)', 'ird-street', '-- Select Street --');
    wrap.appendChild(reg.div);
    wrap.appendChild(tsp.div);
    wrap.appendChild(ward.div);
    wrap.appendChild(street.div);
    parent.insertBefore(wrap, oldTsp);
    let currentData = null;
    reg.sel.addEventListener('change', async () => {
      fill(ward.sel, [], '-- Select Ward --');
      fill(street.sel, [], '-- Select Street --');
      if (!reg.sel.value) { fill(tsp.sel, [], '-- Select Township --'); return; }
      fill(tsp.sel, [], 'Loading...');
      try {
        currentData = await loadRegion(reg.sel.value);
        const tsps = Object.keys(currentData.townships || {}).sort();
        fill(tsp.sel, tsps.map(t => ({ value: t, label: t })), '-- Select Township --');
      } catch (e) {
        fill(tsp.sel, [], 'Error loading data');
        console.error(e);
      }
    });
    tsp.sel.addEventListener('change', () => {
      fill(street.sel, [], '-- Select Street --');
      if (!currentData || !tsp.sel.value) { fill(ward.sel, [], '-- Select Ward --'); return; }
      const wards = Object.keys(currentData.townships[tsp.sel.value] || {}).sort();
      fill(ward.sel, wards.map(w => ({ value: w, label: w })), '-- Select Ward --');
    });
    ward.sel.addEventListener('change', () => {
      if (!currentData || !tsp.sel.value || !ward.sel.value) { fill(street.sel, [], '-- Select Street --'); return; }
      const rows = currentData.townships[tsp.sel.value][ward.sel.value] || [];
      fill(street.sel, rows.map((r, i) => ({ value: String(i), label: `${r.street} (${Number(r.rate).toLocaleString()} MMK)`, rate: r.rate })), '-- Select Street --');
    });
    street.sel.addEventListener('change', () => {
      const opt = street.sel.options[street.sel.selectedIndex];
      if (opt && opt.dataset.rate) {
        rateInput.value = opt.dataset.rate;
        rateInput.dispatchEvent(new Event('input', { bubbles: true }));
        rateInput.dispatchEvent(new Event('change', { bubbles: true }));
      }
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
