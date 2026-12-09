const $ = (selector, root=document) => root.querySelector(selector);
const $$ = (selector, root=document) => [...root.querySelectorAll(selector)];

const menuButton = $('.menu-toggle');
const nav = $('.nav');
if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.textContent = open ? '×' : '☰';
  });
}

const prices = [
  {name:'Ganti Keyboard', price:150000, type:'hardware'},
  {name:'Ganti Baterai', price:200000, type:'hardware'},
  {name:'Ganti LCD', price:350000, type:'hardware'},
  {name:'Upgrade RAM 8GB', price:250000, type:'hardware'},
  {name:'Upgrade SSD 256GB', price:300000, type:'hardware'},
  {name:'Install Windows', price:100000, type:'software'},
  {name:'Bersihkan Laptop', price:75000, type:'hardware'},
  {name:'Troubleshooting', price:100000, type:'software'},
  {name:'Ganti Sparepart', price:150000, type:'hardware'},
  {name:'Install OS', price:100000, type:'software'}
];
const rupiah = n => 'Rp ' + n.toLocaleString('id-ID');

const priceList = $('#price-list');
if (priceList) {
  const renderPrices = filter => {
    priceList.innerHTML = prices.filter(p => filter === 'semua' || p.type === filter)
      .map(p => `<div class="price-row"><span>${p.name}</span><b>${rupiah(p.price)}</b></div>`).join('');
  };
  renderPrices('semua');
  $$('.filter-btn').forEach(btn => btn.addEventListener('click', () => {
    $$('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active'); renderPrices(btn.dataset.filter);
  }));
}

const orderForm = $('#order-form');
if (orderForm) {
  const serviceSelect = $('#service');
  serviceSelect.innerHTML = '<option value="">Pilih layanan</option>' + [...new Set(prices.map(p=>p.name))]
    .map(n=>`<option>${n}</option>`).join('');
  orderForm.addEventListener('submit', e => {
    e.preventDefault();
    if (!orderForm.reportValidity()) return;
    const order = {
      id: 'SL' + String(Date.now()).slice(-8),
      date: new Date().toLocaleDateString('id-ID',{day:'numeric',month:'long',year:'numeric'}),
      name: $('#name').value.trim(), phone: $('#phone').value.trim(),
      service: serviceSelect.value, brand: $('#brand').value,
      complaint: $('#complaint').value.trim(), address: $('#address').value.trim(),
      status: 'Diterima'
    };
    localStorage.setItem('servisLaptopOrder', JSON.stringify(order));
    location.href = 'konfirmasi.html';
  });
}

const confirmation = $('#confirmation');
if (confirmation) {
  const order = JSON.parse(localStorage.getItem('servisLaptopOrder') || 'null');
  if (!order) {
    confirmation.innerHTML = '<div class="success"><div class="success-mark">✓</div><h2>Pesanan Anda Berhasil!</h2><p>Silakan buat pesanan servis untuk mendapatkan nomor pesanan.</p><a class="btn btn-primary" href="pemesanan.html">Buat Pesanan</a></div>';
  } else {
    $('#order-id').textContent = '#' + order.id;
    $('#order-date').textContent = order.date;
    $('#order-name').textContent = order.name;
    $('#order-phone').textContent = order.phone;
    $('#order-service').textContent = order.service;
    $('#order-brand').textContent = order.brand || '-';
  }
}

const statusForm = $('#status-form');
if (statusForm) {
  statusForm.addEventListener('submit', e => {
    e.preventDefault();
    const id = $('#status-number').value.trim().replace(/^#/,'').toUpperCase();
    const order = JSON.parse(localStorage.getItem('servisLaptopOrder') || 'null');
    const result = $('#status-result');
    if (order && id === order.id.toUpperCase()) {
      result.hidden = false;
      result.innerHTML = `<h3>No. Pesanan &nbsp; #${order.id}</h3><div class="timeline"><div class="step done"><span class="step-dot">✓</span><b>Diterima</b><small>${order.date}</small></div><div class="step"><span class="step-dot">2</span><b>Proses</b><small>Menunggu pemeriksaan</small></div><div class="step"><span class="step-dot">3</span><b>Selesai</b><small>Belum selesai</small></div></div><hr><h3>Detail Pesanan</h3><p>Nama: <b>${order.name}</b></p><p>Layanan: <b>${order.service}</b></p><p>Merek Laptop: <b>${order.brand || '-'}</b></p><p>Status: <b class="status-pill">Diterima</b></p>`;
    } else {
      result.hidden = false;
      result.innerHTML = '<p class="error-message">Nomor pesanan tidak ditemukan di perangkat ini. Pastikan nomor benar atau gunakan perangkat yang dipakai saat membuat pesanan.</p>';
    }
  });
}

$$('.faq-question').forEach(button => button.addEventListener('click', () => {
  button.closest('.faq-item').classList.toggle('open');
}));
const detailTitle = $('#detail-title');
if (detailTitle) {
  const params = new URLSearchParams(location.search);
  const service = params.get('layanan');
  if (service) detailTitle.textContent = service;
}
