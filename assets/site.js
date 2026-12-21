(() => {
  const $ = (s) => document.querySelector(s);
  const rp = (n) => 'Rp ' + Math.round(n).toLocaleString('id-ID');

  const btn = $('.menu-btn');
  btn?.addEventListener('click', () => {
    const open = $('#menu').classList.toggle('open');
    btn.setAttribute('aria-expanded', open);
  });

  document.querySelectorAll('[data-confirm]').forEach((f) => f.addEventListener('submit', (e) => {
    if (!confirm(f.dataset.confirm)) e.preventDefault();
  }));
  document.querySelectorAll('[data-show]').forEach((c) => c.addEventListener('change', () => {
    document.getElementById(c.dataset.show).type = c.checked ? 'text' : 'password';
  }));

  const calc = $('#calc');
  if (calc) {
    const margin = Number($('.calc').dataset.margin);
    const round = (n) => Math.round(n / 50000) * 50000;
    const run = () => {
      const p = $('#paket').selectedOptions[0].dataset;
      const jam = Number($('#jam').value);
      const mid = round(p.omzet * $('#lokasi').value * jam / 4);
      const low = round(mid * 0.6);
      const high = round(mid * 1.5);
      const fast = Math.max(1, Math.ceil(p.harga / (high * margin)));
      const slow = Math.max(fast + 1, Math.ceil(p.harga / (low * margin)));
      $('#jam-out').textContent = jam + ' jam';
      $('#mid').textContent = rp(mid);
      $('#low').textContent = rp(low);
      $('#high').textContent = rp(high);
      $('#bep').textContent = fast + ' sampai ' + slow + ' bulan';
    };
    calc.addEventListener('input', run);
    calc.addEventListener('submit', (e) => e.preventDefault());
    run();
  }

  $('#cari')?.addEventListener('input', (e) => {
    const s = e.target.value.trim().toLowerCase();
    let any = false;
    document.querySelectorAll('.prov').forEach((p) => {
      let n = 0;
      p.querySelectorAll('li').forEach((li) => { li.hidden = !li.dataset.cari.includes(s); if (!li.hidden) n++; });
      p.hidden = !n;
      any ||= n > 0;
    });
    $('#kosong').hidden = any;
  });

  const shop = $('#shop');
  if (shop) {
    const sum = () => {
      let t = 0;
      shop.querySelectorAll('.qty').forEach((i) => { t += i.dataset.price * (Number(i.value) || 0); });
      $('#subtotal').textContent = rp(t);
    };
    shop.addEventListener('input', sum);
    sum();
  }
})();
