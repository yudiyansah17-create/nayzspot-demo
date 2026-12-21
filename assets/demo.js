(() => {
  const f = document.querySelector('#form-demo');
  const paket = new URLSearchParams(location.search).get('paket');
  if (paket && [...f.package.options].some((o) => o.value === paket)) f.package.value = paket;
  f.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!f.reportValidity()) return;
    const v = (n) => f.elements[n].value.trim();
    const t = ['Halo Tim Nayz Spot Go, saya ingin konsultasi kemitraan.', '', 'Nama: ' + v('name'), 'WhatsApp: ' + v('phone')];
    if (v('email')) t.push('Email: ' + v('email'));
    if (v('location')) t.push('Rencana lokasi: ' + v('location'));
    if (v('package')) t.push('Paket: ' + f.package.selectedOptions[0].text);
    if (v('message')) t.push('Pertanyaan: ' + v('message'));
    location.href = 'https://wa.me/' + f.dataset.wa + '?text=' + encodeURIComponent(t.join('\n'));
  });
})();
