// ============================================================
// DEMO DATA
// ============================================================
const DB = {
  user: { id:1, nama:'Administrator', email:'admin@perpusdigital.com', role:'admin', no_hp:'08123456789', alamat:'Jakarta Pusat' },
  users: [
    { id:1, nama:'Administrator', email:'admin@perpusdigital.com', password:'admin123', role:'admin' },
    { id:2, nama:'Budi Santoso', email:'budi@email.com', password:'budi123', role:'user' },
  ],
  buku: [
    { id:1, judul:'Laskar Pelangi', penulis:'Andrea Hirata', penerbit:'Bentang Pustaka', tahun:2005, kategori:'Novel', stok:5, stok_tersedia:4, perpus_id:1, perpus_nama:'Perpustakaan Nasional RI', rating:4.8, emoji:'📘' },
    { id:2, judul:'Bumi Manusia', penulis:'Pramoedya Ananta Toer', penerbit:'Hasta Mitra', tahun:1980, kategori:'Novel', stok:3, stok_tersedia:2, perpus_id:1, perpus_nama:'Perpustakaan Nasional RI', rating:4.9, emoji:'📗' },
    { id:3, judul:'Filosofi Teras', penulis:'Henry Manampiring', penerbit:'Kompas', tahun:2018, kategori:'Self-Help', stok:4, stok_tersedia:3, perpus_id:2, perpus_nama:'Perpustakaan Umum Jakarta Pusat', rating:4.6, emoji:'💡' },
    { id:4, judul:'Atomic Habits', penulis:'James Clear', penerbit:'Gramedia', tahun:2019, kategori:'Self-Help', stok:5, stok_tersedia:5, perpus_id:2, perpus_nama:'Perpustakaan Umum Jakarta Pusat', rating:4.7, emoji:'⚛️' },
    { id:5, judul:'Sapiens', penulis:'Yuval Noah Harari', penerbit:'KPG', tahun:2017, kategori:'Sejarah', stok:2, stok_tersedia:1, perpus_id:3, perpus_nama:'Perpustakaan UI Depok', rating:4.8, emoji:'🏛️' },
    { id:6, judul:'The Psychology of Money', penulis:'Morgan Housel', penerbit:'Gramedia', tahun:2021, kategori:'Keuangan', stok:4, stok_tersedia:3, perpus_id:3, perpus_nama:'Perpustakaan UI Depok', rating:4.5, emoji:'💰' },
    { id:7, judul:'Pulang', penulis:'Tere Liye', penerbit:'Republika', tahun:2015, kategori:'Novel', stok:3, stok_tersedia:0, perpus_id:4, perpus_nama:'TBM Menteng', rating:4.4, emoji:'🏡' },
    { id:8, judul:'Dune', penulis:'Frank Herbert', penerbit:'Gramedia', tahun:2021, kategori:'Fantasi', stok:2, stok_tersedia:2, perpus_id:5, perpus_nama:'Perpustakaan Daerah DKI', rating:4.6, emoji:'🔮' },
  ],
  peminjaman: [
    { id:1, kode:'PJM-20240601-A1B2', user_id:1, buku_id:1, perpus_nama:'Perpustakaan Nasional RI', judul:'Laskar Pelangi', penulis:'Andrea Hirata', tgl_pinjam:'2024-05-20', deadline:'2024-06-03', status:'dipinjam', denda:6000, status_denda:'belum_bayar' },
    { id:2, kode:'PJM-20240605-C3D4', user_id:1, buku_id:3, perpus_nama:'Perpustakaan Umum Jakarta Pusat', judul:'Filosofi Teras', penulis:'Henry Manampiring', tgl_pinjam:'2024-05-28', deadline:'2024-06-11', status:'dipinjam', denda:0, status_denda:null },
    { id:3, kode:'PJM-20240510-E5F6', user_id:1, buku_id:2, perpus_nama:'Perpustakaan Nasional RI', judul:'Bumi Manusia', penulis:'Pramoedya Ananta Toer', tgl_pinjam:'2024-04-15', deadline:'2024-04-29', tgl_kembali:'2024-04-28', status:'dikembalikan', denda:0, status_denda:null },
    { id:4, kode:'PJM-20240612-G7H8', user_id:2, buku_id:5, perpus_nama:'Perpustakaan UI Depok', judul:'Sapiens', penulis:'Yuval Noah Harari', tgl_pinjam:'2024-06-01', deadline:'2024-06-15', status:'pending', denda:0, status_denda:null },
  ],
  denda: [
    { id:1, peminjaman_id:1, user_id:1, judul:'Laskar Pelangi', kode:'PJM-20240601-A1B2', hari:3, tarif:2000, total:6000, status:'belum_bayar', tgl_bayar:null },
  ],
  notifikasi: [
    { id:1, judul:'⏰ Buku Hampir Jatuh Tempo', pesan:'Buku "Laskar Pelangi" harus dikembalikan dalam 2 hari (2024-06-03).', tipe:'deadline', is_read:0, created_at: new Date(Date.now()-3600000).toISOString() },
    { id:2, judul:'💸 Denda Keterlambatan', pesan:'Buku terlambat 3 hari. Denda: Rp 6.000. Segera bayar sebelum meminjam buku baru.', tipe:'denda', is_read:0, created_at: new Date(Date.now()-86400000).toISOString() },
    { id:3, judul:'✅ Peminjaman Disetujui', pesan:'Peminjaman buku "Filosofi Teras" kode PJM-20240605-C3D4 telah disetujui.', tipe:'info', is_read:1, created_at: new Date(Date.now()-172800000).toISOString() },
  ],
  perpustakaan: [
    { id:1, nama:'Perpustakaan Nasional RI', alamat:'Jl. Salemba Raya No.28A, Jakarta Pusat', lat:-6.1975, lon:106.8455, jam:'Sen-Jum: 08:00-20:00', jarak:1.2, total_buku:156 },
    { id:2, nama:'Perpustakaan Umum Jakarta Pusat', alamat:'Jl. Perintis Kemerdekaan No.5, Jakarta Pusat', lat:-6.1854, lon:106.8452, jam:'Sen-Sab: 08:00-17:00', jarak:2.4, total_buku:89 },
    { id:3, nama:'Perpustakaan UI Depok', alamat:'Jl. Margonda Raya, Depok, Jawa Barat', lat:-6.3608, lon:106.8316, jam:'Sen-Jum: 08:00-21:00', jarak:4.8, total_buku:312 },
    { id:4, nama:'TBM Menteng', alamat:'Jl. HOS Cokroaminoto, Menteng, Jakarta Pusat', lat:-6.2001, lon:106.8310, jam:'Sen-Ming: 09:00-18:00', jarak:3.1, total_buku:45 },
    { id:5, nama:'Perpustakaan Daerah DKI', alamat:'Jl. Perintis Kemerdekaan, Jakarta Timur', lat:-6.1870, lon:106.9011, jam:'Sen-Jum: 08:00-16:00', jarak:5.6, total_buku:203 },
  ],
};

// ============================================================
// AUTH
// ============================================================
let currentUser = null;

function switchAuthTab(tab) {
  document.querySelectorAll('.auth-tab').forEach((b,i)=>b.classList.toggle('active',(i===0&&tab==='login')||(i===1&&tab==='register')));
  document.getElementById('form-login').classList.toggle('hidden',tab!=='login');
  document.getElementById('form-register').classList.toggle('hidden',tab!=='register');
}

function doLogin() {
  const email = document.getElementById('login-email').value.trim();
  const pass  = document.getElementById('login-password').value;
  const user  = DB.users.find(u=>u.email===email && u.password===pass);
  if (!user) return showToast('Email atau password salah', 'error');
  currentUser = user;
  localStorage.setItem('demo_user', JSON.stringify(user));
  enterApp();
  showToast(`Selamat datang, ${user.nama}! 👋`, 'success');
}

function doRegister() {
  const nama  = document.getElementById('reg-nama').value.trim();
  const email = document.getElementById('reg-email').value.trim();
  const pass  = document.getElementById('reg-password').value;
  if (!nama||!email||!pass) return showToast('Lengkapi semua field', 'error');
  if (pass.length < 6) return showToast('Password minimal 6 karakter', 'error');
  if (DB.users.find(u=>u.email===email)) return showToast('Email sudah terdaftar', 'error');
  const id = DB.users.length + 1;
  DB.users.push({id, nama, email, password:pass, role:'user'});
  showToast('Registrasi berhasil! Silakan login.', 'success');
  switchAuthTab('login');
  document.getElementById('login-email').value = email;
}

function doLogout() {
  currentUser = null;
  localStorage.removeItem('demo_user');
  document.getElementById('screen-app').classList.add('hidden');
  document.getElementById('screen-auth').style.display = 'flex';
  showToast('Sampai jumpa! 👋', 'info');
}

function enterApp() {
  document.getElementById('screen-auth').style.display = 'none';
  document.getElementById('screen-app').classList.remove('hidden');
  setupUserUI();
  navigateTo('dashboard');
  renderNotifDot();
  if (currentUser.role === 'admin') document.getElementById('admin-nav').style.display = 'block';
}

function setupUserUI() {
  const u = currentUser;
  const init = u.nama[0].toUpperCase();
  document.getElementById('sidebar-avatar').textContent = init;
  document.getElementById('sidebar-name').textContent   = u.nama;
  document.getElementById('sidebar-role').textContent   = u.role==='admin'?'⚙️ Administrator':'👤 Anggota';
  document.getElementById('p-avatar').textContent  = init;
  document.getElementById('p-nama').textContent    = u.nama;
  document.getElementById('p-email').textContent   = u.email;
  document.getElementById('p-role').textContent    = u.role;
  document.getElementById('p-nama-i').value        = u.nama;
  document.getElementById('p-hp-i').value          = u.no_hp || '';
  document.getElementById('p-alamat-i').value      = u.alamat || '';
}

// ============================================================
// NAVIGATION
// ============================================================
function navigateTo(page) {
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n=>n.classList.remove('active'));
  document.getElementById('page-'+page)?.classList.add('active');
  document.querySelector(`[data-page="${page}"]`)?.classList.add('active');
  const titles = {dashboard:'Dashboard',katalog:'Katalog Buku',pinjaman:'Pinjaman Saya',denda:'Denda',baca:'Baca Online',peta:'Cari Perpustakaan',admin:'Kelola Sistem',profil:'Profil Saya'};
  document.getElementById('topbar-title').textContent = titles[page]||'';
  if (window.innerWidth<=768) document.getElementById('sidebar').classList.remove('open');
  const fn = {dashboard:renderDashboard,katalog:renderKatalog,pinjaman:()=>renderPinjaman(''),denda:renderDenda,baca:renderBacaGrid,peta:()=>{ setTimeout(()=>{ if(leafletMap) leafletMap.invalidateSize(); },100); },admin:renderAdmin,profil:()=>{}};
  fn[page]?.();
}

// ============================================================
// DASHBOARD
// ============================================================
function renderDashboard() {
  const myPinjam = DB.peminjaman.filter(p=>p.user_id===currentUser.id);
  const aktif    = myPinjam.filter(p=>['dipinjam','disetujui'].includes(p.status));
  const selesai  = myPinjam.filter(p=>p.status==='dikembalikan');
  const denda    = DB.denda.filter(d=>d.user_id===currentUser.id && d.status==='belum_bayar');
  const totalDenda = denda.reduce((s,d)=>s+d.total,0);

  document.getElementById('st-total').textContent  = myPinjam.length;
  document.getElementById('st-aktif').textContent  = aktif.length;
  document.getElementById('st-selesai').textContent= selesai.length;
  document.getElementById('st-denda').textContent  = formatRp(totalDenda);

  const badge = document.getElementById('badge-denda');
  if (denda.length>0){ badge.textContent=denda.length; badge.classList.remove('hidden'); }
  else badge.classList.add('hidden');

  document.getElementById('dash-loans').innerHTML = aktif.length
    ? aktif.map(p=>`<div style="display:flex;justify-content:space-between;align-items:center;padding:12px;background:var(--bg3);border-radius:10px;gap:12px;margin-bottom:8px">
        <div><div style="font-size:13px;font-weight:700">${p.judul}</div><div style="font-size:12px;color:var(--muted)">⏰ Deadline: ${formatDate(p.deadline)}</div></div>
        ${deadlineTag(p.deadline)}
      </div>`).join('')
    : '<div class="empty-state"><div class="icon">📚</div><p>Tidak ada pinjaman aktif</p></div>';

  document.getElementById('dash-notifs').innerHTML = DB.notifikasi.slice(0,4).map(n=>`
    <div class="notif-item ${n.is_read?'':'unread'} ${n.tipe}-type" onclick="markRead(${n.id})" style="margin-bottom:4px">
      <div class="notif-title">${n.judul}</div>
      <div class="notif-msg">${n.pesan}</div>
      <div class="notif-time">${timeAgo(n.created_at)}</div>
    </div>`).join('');
}

// ============================================================
// KATALOG
// ============================================================
function renderKatalog() {
  const q   = (document.getElementById('search-buku')?.value||'').toLowerCase();
  const kat = document.getElementById('filter-kat')?.value||'';
  let list  = DB.buku;
  if (q) list = list.filter(b=>b.judul.toLowerCase().includes(q)||b.penulis.toLowerCase().includes(q));
  if (kat) list = list.filter(b=>b.kategori===kat);

  const grid = document.getElementById('buku-grid');
  grid.innerHTML = list.length ? list.map(b=>`
    <div class="book-card" onclick="showBookDetail(${b.id})">
      <div class="book-cover">
        <span>${b.emoji}</span>
        <span class="book-stock ${b.stok_tersedia<1?'zero':''}">${b.stok_tersedia<1?'Habis':b.stok_tersedia+' tersedia'}</span>
      </div>
      <div class="book-info">
        <div class="book-title">${b.judul}</div>
        <div class="book-author">${b.penulis}</div>
        <div class="book-meta">
          <span class="book-category">${b.kategori}</span>
          <span class="book-rating">★ ${b.rating}</span>
        </div>
      </div>
    </div>`).join('')
  : '<div class="empty-state" style="grid-column:1/-1"><div class="icon">📚</div><h3>Tidak ada buku</h3><p>Coba kata kunci lain</p></div>';
}

function showBookDetail(id) {
  const b = DB.buku.find(x=>x.id===id);
  if (!b) return;
  document.getElementById('modal-book-title').textContent = b.judul;
  document.getElementById('modal-book-body').innerHTML = `
    <div style="display:flex;gap:20px;margin-bottom:20px">
      <div style="width:90px;height:130px;background:var(--bg3);border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:40px;flex-shrink:0">${b.emoji}</div>
      <div>
        <p style="color:var(--muted);font-size:12px">Penulis</p><p style="font-weight:600;margin-bottom:10px">${b.penulis}</p>
        <p style="color:var(--muted);font-size:12px">Penerbit</p><p style="font-weight:600;margin-bottom:10px">${b.penerbit} (${b.tahun})</p>
        <p style="color:var(--muted);font-size:12px">Perpustakaan</p><p style="font-weight:600;margin-bottom:10px">📍 ${b.perpus_nama}</p>
        <p style="color:var(--muted);font-size:12px">Stok Tersedia</p>
        <p style="font-weight:700;color:${b.stok_tersedia>0?'var(--green)':'var(--red)'}">${b.stok_tersedia>0?b.stok_tersedia+' buku':'Tidak tersedia'}</p>
      </div>
    </div>
    <div style="display:flex;gap:10px">
      ${b.stok_tersedia>0?`<button class="btn btn-primary" onclick="ajukanPinjam(${b.id})">📚 Ajukan Pinjam</button>`:'<button class="btn btn-ghost" disabled>Stok Habis</button>'}
      <button class="btn btn-ghost" onclick="document.getElementById('modal-book').classList.add('hidden')">Tutup</button>
    </div>`;
  document.getElementById('modal-book').classList.remove('hidden');
}

function ajukanPinjam(buku_id) {
  const buku = DB.buku.find(b=>b.id===buku_id);
  if (!buku||buku.stok_tersedia<1) return showToast('Stok tidak tersedia','error');

  const hasDenda = DB.denda.some(d=>d.user_id===currentUser.id&&d.status==='belum_bayar');
  if (hasDenda) return showToast('Lunasi denda terlebih dahulu!','error');

  const aktif = DB.peminjaman.filter(p=>p.user_id===currentUser.id&&['pending','disetujui','dipinjam'].includes(p.status));
  if (aktif.length>=3) return showToast('Maksimal 3 buku dipinjam bersamaan','error');

  const kode = 'PJM-'+new Date().toISOString().slice(0,10).replace(/-/g,'')+'-'+Math.random().toString(36).substr(2,4).toUpperCase();
  const deadline = new Date(Date.now()+14*86400000).toISOString().slice(0,10);
  DB.peminjaman.push({id:DB.peminjaman.length+1,kode,user_id:currentUser.id,buku_id,perpus_nama:buku.perpus_nama,judul:buku.judul,penulis:buku.penulis,tgl_pinjam:new Date().toISOString().slice(0,10),deadline,status:'pending',denda:0,status_denda:null});
  buku.stok_tersedia--;

  DB.notifikasi.unshift({id:DB.notifikasi.length+1,judul:'📚 Pengajuan Peminjaman',pesan:`Buku "${buku.judul}" (${kode}) sedang diproses. Deadline: ${deadline}.`,tipe:'info',is_read:0,created_at:new Date().toISOString()});
  renderNotifDot();
  document.getElementById('modal-book').classList.add('hidden');
  showToast(`Berhasil! Kode: ${kode} | Deadline: ${deadline}`,'success',5000);
  renderKatalog();
}

// ============================================================
// PINJAMAN
// ============================================================
function renderPinjaman(filter='') {
  let list = DB.peminjaman.filter(p=>p.user_id===currentUser.id);
  if (filter) list = list.filter(p=>p.status===filter);
  const el = document.getElementById('pinjaman-list');
  el.innerHTML = list.length ? list.map(p=>`
    <div class="loan-card">
      <div class="loan-icon">📖</div>
      <div class="loan-info">
        <div class="loan-title">${p.judul}</div>
        <div class="loan-meta">
          ✍️ ${p.penulis} &nbsp;|&nbsp; 📍 ${p.perpus_nama}<br>
          📅 Pinjam: ${formatDate(p.tgl_pinjam)} &nbsp;|&nbsp; ⏰ Deadline: ${formatDate(p.deadline)}
          ${p.tgl_kembali?`<br>✅ Dikembalikan: ${formatDate(p.tgl_kembali)}`:''}
          ${p.denda>0?`<br>💸 Denda: <strong style="color:var(--red)">${formatRp(p.denda)}</strong> <span class="badge badge-${p.status_denda==='sudah_bayar'?'paid':'fine'}">${p.status_denda==='sudah_bayar'?'Lunas':'Belum Bayar'}</span>`:''}
        </div>
        <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
          ${statusBadge(p.status)}
          ${p.status==='dipinjam'?deadlineTag(p.deadline):''}
          <span style="font-size:12px;color:var(--muted)">Kode: ${p.kode}</span>
        </div>
        ${p.status==='dipinjam'?`<div class="deadline-bar" style="margin-top:8px"><div class="deadline-fill ${deadlineClass(p.deadline)}" style="width:${deadlinePct(p.tgl_pinjam,p.deadline)}%"></div></div>`:''}
      </div>
    </div>`).join('')
  : '<div class="empty-state"><div class="icon">📋</div><h3>Tidak ada data</h3></div>';
}

function filterPinjaman(status,btn) {
  document.querySelectorAll('#page-pinjaman .tab-btn').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
  renderPinjaman(status);
}

// ============================================================
// DENDA
// ============================================================
function renderDenda() {
  const dendaUser = DB.denda.filter(d=>d.user_id===currentUser.id);
  const belumBayar = dendaUser.filter(d=>d.status==='belum_bayar');
  const totalUnpaid = belumBayar.reduce((s,d)=>s+d.total,0);

  document.getElementById('denda-summary').innerHTML = belumBayar.length
    ? `<div class="fine-alert"><div style="font-size:28px">⚠️</div><div><div style="font-weight:700;margin-bottom:4px">${belumBayar.length} denda belum dibayar</div><div class="fine-amount">${formatRp(totalUnpaid)}</div><div style="font-size:12px;color:var(--muted);margin-top:4px">Lunasi denda sebelum meminjam buku baru</div></div></div>`
    : `<div style="background:rgba(74,222,128,.08);border:1px solid rgba(74,222,128,.2);border-radius:var(--radius);padding:16px 20px;color:var(--green);font-weight:600;margin-bottom:20px">✅ Tidak ada denda yang belum dibayar</div>`;

  document.getElementById('denda-tbody').innerHTML = dendaUser.length
    ? dendaUser.map(d=>`
      <tr>
        <td><span style="font-weight:600">${d.judul}</span><br><span style="font-size:12px;color:var(--muted)">${d.kode}</span></td>
        <td style="color:var(--red);font-weight:700">${d.hari} hari</td>
        <td style="font-weight:700">${formatRp(d.total)}</td>
        <td>${d.status==='sudah_bayar'?'<span class="badge badge-paid">✅ Lunas</span>':'<span class="badge badge-fine">⚠️ Belum Bayar</span>'}</td>
      </tr>`).join('')
    : '<tr><td colspan="4" style="text-align:center;color:var(--muted);padding:40px">Tidak ada riwayat denda</td></tr>';
}


// ============================================================
// PETA — LEAFLET (gratis, tanpa API key)
// ============================================================
let leafletMap   = null;
let myMarker     = null;
let libMarkers   = [];
let myLat        = null;
let myLon        = null;
let mapInitialized = false;

function initLeafletMap(lat, lon) {
  // Kalau map sudah ada, cukup set view
  if (leafletMap) {
    leafletMap.setView([lat, lon], 14);
    return;
  }

  leafletMap = L.map('map', { zoomControl: true }).setView([lat, lon], 14);

  // Tile layer OpenStreetMap — gratis, tanpa API key
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    maxZoom: 19,
  }).addTo(leafletMap);

  mapInitialized = true;
}

function getMyLocation() {
  if (!navigator.geolocation) return showToast('Browser tidak mendukung geolokasi', 'error');
  document.getElementById('loc-status').textContent = '📡 Mendeteksi lokasi...';

  navigator.geolocation.getCurrentPosition(
    pos => {
      myLat = pos.coords.latitude;
      myLon = pos.coords.longitude;
      document.getElementById('loc-status').textContent = `✅ Lokasi ditemukan`;

      initLeafletMap(myLat, myLon);

      // Marker lokasi saya
      if (myMarker) myMarker.remove();
      const myIcon = L.divIcon({
        className: '',
        html: `<div style="width:16px;height:16px;background:#60a5fa;border:3px solid #fff;border-radius:50%;box-shadow:0 2px 8px rgba(0,0,0,0.4)"></div>`,
        iconSize: [16, 16], iconAnchor: [8, 8],
      });
      myMarker = L.marker([myLat, myLon], { icon: myIcon })
        .addTo(leafletMap)
        .bindPopup('<b>📍 Lokasi Saya</b>')
        .openPopup();

      renderLibraries();
    },
    err => {
      document.getElementById('loc-status').textContent = '❌ Gagal mendapatkan lokasi';
      showToast('Izinkan akses lokasi di browser kamu', 'error');
    },
    { enableHighAccuracy: true, timeout: 10000 }
  );
}

function initMapJakarta() {
  // Fallback: tampilkan peta Jakarta tanpa GPS
  myLat = -6.2088;
  myLon = 106.8456;
  document.getElementById('loc-status').textContent = '📍 Menampilkan Jakarta (demo)';
  initLeafletMap(myLat, myLon);
  renderLibraries();
}

function filterByRadius() {
  if (myLat) renderLibraries();
}

function renderLibraries() {
  const r       = parseFloat(document.getElementById('radius-sel')?.value || 5);
  const nearby  = DB.perpustakaan
    .map(p => ({ ...p, jarak: hitungJarak(myLat, myLon, p.lat, p.lon) }))
    .filter(p => p.jarak <= r)
    .sort((a, b) => a.jarak - b.jarak);

  // Hapus marker lama
  libMarkers.forEach(m => m.remove());
  libMarkers = [];

  // Tambah marker tiap perpustakaan
  nearby.forEach((p, i) => {
    const icon = L.divIcon({
      className: '',
      html: `<div style="
        width:34px;height:34px;
        background:#e8b86d;color:#0e0f14;
        border-radius:50%;border:2px solid #fff;
        display:flex;align-items:center;justify-content:center;
        font-size:13px;font-weight:900;
        box-shadow:0 3px 10px rgba(0,0,0,0.4);
        cursor:pointer">${i + 1}</div>`,
      iconSize: [34, 34], iconAnchor: [17, 17],
    });

    const marker = L.marker([p.lat, p.lon], { icon })
      .addTo(leafletMap)
      .bindPopup(`
        <div style="font-family:DM Sans,sans-serif;min-width:180px">
          <b style="font-size:14px">🏛️ ${p.nama}</b><br>
          <span style="font-size:12px;color:#666">${p.alamat}</span><br><br>
          <span style="color:#e8b86d;font-weight:700">📍 ${p.jarak.toFixed(1)} km</span> &nbsp;
          <span style="font-size:12px">📚 ${p.total_buku} buku</span><br>
          <span style="font-size:12px">🕐 ${p.jam}</span>
        </div>`);

    marker.on('click', () => {
      document.querySelectorAll('.library-item').forEach(el => el.style.borderColor = '');
      document.getElementById('lib-' + p.id)?.style.setProperty('border-color', 'var(--accent)');
      document.getElementById('lib-' + p.id)?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });

    libMarkers.push(marker);
  });

  // Sidebar list
  const el = document.getElementById('library-list');
  el.innerHTML = nearby.length
    ? nearby.map((p, i) => `
      <div class="library-item" id="lib-${p.id}" onclick="focusLibrary(${p.lat},${p.lon},${p.id})">
        <div class="library-dist">${p.jarak.toFixed(1)} km</div>
        <div>
          <div class="library-name">
            <span style="background:#e8b86d;color:#0e0f14;width:18px;height:18px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;font-size:10px;font-weight:900;margin-right:6px">${i+1}</span>
            ${p.nama}
          </div>
          <div class="library-addr">${p.alamat}</div>
          <div style="font-size:11px;color:var(--accent);margin-top:4px">🕐 ${p.jam}</div>
          <div style="font-size:11px;color:var(--muted);margin-top:2px">📚 ${p.total_buku} buku tersedia</div>
        </div>
      </div>`).join('')
    : `<div class="empty-state"><div class="icon">🏛️</div><h3>Tidak ada</h3><p>Tidak ada perpustakaan dalam radius ${r} km</p></div>`;
}

function focusLibrary(lat, lon, id) {
  document.querySelectorAll('.library-item').forEach(el => el.style.borderColor = '');
  document.getElementById('lib-' + id).style.borderColor = 'var(--accent)';
  leafletMap.flyTo([lat, lon], 16, { animate: true, duration: 0.8 });
  // Buka popup marker yang sesuai
  libMarkers.forEach(m => {
    const pos = m.getLatLng();
    if (Math.abs(pos.lat - lat) < 0.0001) m.openPopup();
  });
}

// Haversine formula — hitung jarak dalam km
function hitungJarak(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = Math.sin(dLat/2)**2 + Math.cos(lat1*Math.PI/180) * Math.cos(lat2*Math.PI/180) * Math.sin(dLon/2)**2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
}


// ============================================================
// NOTIFIKASI
// ============================================================
function toggleNotifPanel() {
  document.getElementById('notif-panel').classList.toggle('open');
  renderNotifPanel();
}

function renderNotifPanel() {
  document.getElementById('notif-panel-list').innerHTML = DB.notifikasi.length
    ? DB.notifikasi.map(n=>`
      <div class="notif-item ${n.is_read?'':'unread'} ${n.tipe}-type" onclick="markRead(${n.id})" style="margin-bottom:4px">
        <div class="notif-title">${n.judul}</div>
        <div class="notif-msg">${n.pesan}</div>
        <div class="notif-time">${timeAgo(n.created_at)}</div>
      </div>`).join('')
    : '<div class="empty-state"><div class="icon">🔔</div><p>Tidak ada notifikasi</p></div>';
}

function renderNotifDot() {
  const unread = DB.notifikasi.filter(n=>!n.is_read).length;
  document.getElementById('notif-dot').classList.toggle('hidden',unread===0);
}

function markRead(id) {
  const n = DB.notifikasi.find(x=>x.id===id);
  if (n) n.is_read = 1;
  renderNotifPanel();
  renderNotifDot();
}

function markAllRead() {
  DB.notifikasi.forEach(n=>n.is_read=1);
  renderNotifPanel();
  renderNotifDot();
  showToast('Semua notifikasi telah dibaca','success');
}

// ============================================================
// ADMIN
// ============================================================
function adminTab(tab, btn) {
  ['pending','denda-admin','tambah','statistik','konten'].forEach(t=>document.getElementById('admin-tab-'+t)?.classList.add('hidden'));
  document.querySelectorAll('#page-admin .tab-btn').forEach(b=>b.classList.remove('active'));
  document.getElementById('admin-tab-'+tab)?.classList.remove('hidden');
  btn.classList.add('active');
  if (tab==='statistik') renderAdminStats();
  if (tab==='denda-admin') renderAdminDenda();
}

function renderAdmin() {
  const pending = DB.peminjaman.filter(p=>p.status==='pending');
  document.getElementById('admin-pending-tbody').innerHTML = pending.length
    ? pending.map(p=>`
      <tr>
        <td><code style="color:var(--accent);font-size:12px">${p.kode}</code></td>
        <td>${DB.users.find(u=>u.id===p.user_id)?.nama||'-'}</td>
        <td style="font-weight:600">${p.judul}</td>
        <td>${formatDate(p.deadline)}</td>
        <td>
          <div style="display:flex;gap:8px">
            <button class="btn btn-success btn-sm" onclick="setujuiPinjam(${p.id},'disetujui')">✅ Setujui</button>
            <button class="btn btn-danger btn-sm" onclick="setujuiPinjam(${p.id},'ditolak')">❌ Tolak</button>
          </div>
        </td>
      </tr>`).join('')
    : '<tr><td colspan="5" style="text-align:center;color:var(--muted);padding:40px">Tidak ada permintaan pending 🎉</td></tr>';
}

function setujuiPinjam(id, status) {
  const p = DB.peminjaman.find(x=>x.id===id);
  if (!p) return;
  p.status = status;
  if (status==='disetujui') {
    DB.notifikasi.unshift({id:DB.notifikasi.length+1,judul:'✅ Peminjaman Disetujui',pesan:`Buku "${p.judul}" (${p.kode}) telah disetujui. Silakan ambil di perpustakaan.`,tipe:'info',is_read:0,created_at:new Date().toISOString()});
    renderNotifDot();
  }
  showToast(status==='disetujui'?'Pinjaman disetujui!':'Pinjaman ditolak', status==='disetujui'?'success':'info');
  renderAdmin();
}

function renderAdminDenda() {
  const belumBayar = DB.denda.filter(d=>d.status==='belum_bayar');
  document.getElementById('admin-denda-tbody').innerHTML = belumBayar.length
    ? belumBayar.map(d=>`
      <tr>
        <td>${DB.users.find(u=>u.id===d.user_id)?.nama||'-'}</td>
        <td>${d.judul}</td>
        <td style="color:var(--red);font-weight:700">${d.hari} hari</td>
        <td style="font-weight:700">${formatRp(d.total)}</td>
        <td><button class="btn btn-success btn-sm" onclick="bayarDenda(${d.id})">💰 Lunas</button></td>
      </tr>`).join('')
    : '<tr><td colspan="5" style="text-align:center;color:var(--muted);padding:40px">Tidak ada denda belum bayar 🎉</td></tr>';
}

function bayarDenda(id) {
  const d = DB.denda.find(x=>x.id===id);
  if (!d) return;
  d.status = 'sudah_bayar'; d.tgl_bayar = new Date().toISOString();
  const pinjam = DB.peminjaman.find(p=>p.id===d.peminjaman_id);
  if (pinjam) { pinjam.status_denda = 'sudah_bayar'; }
  DB.notifikasi.unshift({id:DB.notifikasi.length+1,judul:'💰 Denda Lunas',pesan:`Denda ${formatRp(d.total)} telah dibayar.`,tipe:'info',is_read:0,created_at:new Date().toISOString()});
  renderNotifDot();
  showToast('Denda berhasil dilunasi!','success');
  renderAdminDenda();
  document.getElementById('badge-denda').classList.add('hidden');
}

function renderAdminStats() {
  document.getElementById('admin-stats').innerHTML = [
    {v:DB.buku.length, l:'Total Buku', i:'📚'},
    {v:DB.users.filter(u=>u.role==='user').length, l:'Total Anggota', i:'👥'},
    {v:DB.peminjaman.filter(p=>['dipinjam','disetujui'].includes(p.status)).length, l:'Pinjaman Aktif', i:'📖'},
    {v:DB.peminjaman.filter(p=>p.status==='pending').length, l:'Pending', i:'⏳'},
    {v:DB.perpustakaan.length, l:'Perpustakaan', i:'🏛️'},
    {v:formatRp(DB.denda.filter(d=>d.status==='belum_bayar').reduce((s,d)=>s+d.total,0)), l:'Total Denda Belum Bayar', i:'💸'},
  ].map(s=>`
    <div class="stat-card">
      <div class="stat-value">${s.v}</div>
      <div class="stat-label">${s.l}</div>
      <div class="stat-icon">${s.i}</div>
    </div>`).join('');
}

function tambahBuku() {
  const judul   = document.getElementById('nb-judul').value.trim();
  const penulis = document.getElementById('nb-penulis').value.trim();
  if (!judul||!penulis) return showToast('Judul dan penulis wajib','error');
  DB.buku.push({
    id:DB.buku.length+1, judul, penulis,
    penerbit:document.getElementById('nb-penerbit').value,
    kategori:document.getElementById('nb-kat').value||'Umum',
    stok:parseInt(document.getElementById('nb-stok').value)||1,
    stok_tersedia:parseInt(document.getElementById('nb-stok').value)||1,
    perpus_id:1, perpus_nama:'Perpustakaan Nasional RI', rating:0, emoji:'📗'
  });
  showToast('Buku berhasil ditambahkan!','success');
  ['nb-judul','nb-penulis','nb-penerbit','nb-kat'].forEach(id=>document.getElementById(id).value='');
  document.getElementById('nb-stok').value='1';
}

function updateProfil() {
  const nama = document.getElementById('p-nama-i').value.trim();
  if (!nama) return showToast('Nama tidak boleh kosong','error');
  currentUser.nama = nama;
  currentUser.no_hp = document.getElementById('p-hp-i').value;
  currentUser.alamat = document.getElementById('p-alamat-i').value;
  setupUserUI();
  showToast('Profil berhasil diupdate!','success');
}

// ============================================================
// HELPERS
// ============================================================
function showToast(msg, type='info', duration=3500) {
  const icons={success:'✅',error:'❌',info:'ℹ️'};
  const el=document.createElement('div');
  el.className=`toast ${type}`;
  el.innerHTML=`<span>${icons[type]||'ℹ️'}</span><span>${msg}</span>`;
  document.getElementById('toast-container').appendChild(el);
  setTimeout(()=>{el.style.animation='fadeOut .3s ease forwards';setTimeout(()=>el.remove(),300)},duration);
}

function formatDate(str) {
  if (!str) return '-';
  return new Date(str).toLocaleDateString('id-ID',{day:'numeric',month:'short',year:'numeric'});
}

function formatRp(n) {
  return 'Rp '+parseFloat(n||0).toLocaleString('id-ID');
}

function timeAgo(str) {
  if (!str) return '';
  const diff=(Date.now()-new Date(str))/1000;
  if (diff<60) return 'Baru saja';
  if (diff<3600) return `${Math.floor(diff/60)} menit lalu`;
  if (diff<86400) return `${Math.floor(diff/3600)} jam lalu`;
  return `${Math.floor(diff/86400)} hari lalu`;
}

function statusBadge(s) {
  const m={pending:['badge-pending','⏳ Pending'],disetujui:['badge-approved','✅ Disetujui'],dipinjam:['badge-active','📖 Dipinjam'],dikembalikan:['badge-returned','📦 Dikembalikan'],ditolak:['badge-rejected','❌ Ditolak']};
  const [cls,label]=m[s]||['badge-pending',s];
  return `<span class="badge ${cls}">${label}</span>`;
}

function deadlineTag(deadline) {
  const days=Math.ceil((new Date(deadline)-new Date())/86400000);
  if (days<0) return `<span class="countdown-ring countdown-over">🔴 Terlambat ${Math.abs(days)} hari</span>`;
  if (days<=3) return `<span class="countdown-ring countdown-warn">⚠️ ${days} hari lagi</span>`;
  return `<span class="countdown-ring countdown-ok">✅ ${days} hari lagi</span>`;
}

function deadlineClass(deadline) {
  const days=Math.ceil((new Date(deadline)-new Date())/86400000);
  return days<0?'deadline-over':days<=3?'deadline-warn':'deadline-ok';
}

function deadlinePct(start,end) {
  const total=new Date(end)-new Date(start);
  const elapsed=Date.now()-new Date(start);
  return Math.min(100,Math.max(5,(elapsed/total)*100)).toFixed(0);
}

// ============================================================
// RESPONSIVE
// ============================================================
function checkMobile() {
  document.getElementById('menu-toggle').style.display=window.innerWidth<=768?'flex':'none';
}
window.addEventListener('resize',checkMobile);
checkMobile();

// ============================================================
// INIT
// ============================================================
(function init() {
  const saved = localStorage.getItem('demo_user');
  if (saved) {
    try { currentUser=JSON.parse(saved); enterApp(); }
    catch { localStorage.removeItem('demo_user'); }
  }
})();
// ============================================================
// BACA ONLINE — DATA & STATE
// ============================================================

// Storage konten buku (di production: simpan ke DB via Laravel)
// Format: { buku_id: { format:'teks'|'pdf', halaman:[...], pdf_url:'', total_pages:0, preview_pages:3 } }
let kontenBuku = JSON.parse(localStorage.getItem('konten_buku') || '{}');

// Isi konten demo untuk buku yang ada
function initKontenDemo() {
  if (Object.keys(kontenBuku).length > 0) return; // sudah ada data

  kontenBuku = {
    1: {
      format: 'teks',
      preview_pages: 3,
      total_pages: 12,
      judul: 'Laskar Pelangi',
      penulis: 'Andrea Hirata',
      halaman: [
        { no: 1, judul: 'Bab 1 — Sekolah Kami', isi: `Sekolah kami adalah sekolah paling miskin yang pernah kami tahu. Sebuah bangunan tua berbahan kayu dengan atap yang bocor di sana-sini.\n\nNamun di sinilah, di SD Muhammadiyah Gantong di pulau Belitung, kisah luar biasa itu bermula. Kisah tentang sembilan anak dari keluarga miskin yang memiliki tekad membaja untuk meraih pendidikan.\n\nHari itu adalah hari pertama masuk sekolah. Pak Harfan, kepala sekolah kami yang sudah tua, berdiri di depan kelas dengan wajah penuh kekhawatiran. Ada sebuah keputusan berat yang harus ia buat hari itu — apakah sekolah ini akan terus berjalan atau ditutup selamanya.\n\n"Kita butuh sepuluh murid," bisiknya pada Bu Muslimah, guru muda kami yang cantik dan berdedikasi. "Kalau tidak cukup, sekolah ini harus tutup."` },
        { no: 2, judul: 'Bab 2 — Ikal dan Lintang', isi: `Di antara sembilan murid itu, ada dua anak yang akan menjadi sahabat seumur hidup — Ikal dan Lintang.\n\nIkal, si pencerita dalam kisah ini, adalah anak seorang karyawan PN Timah yang sederhana. Sementara Lintang adalah anak nelayan miskin yang harus menempuh jarak 80 kilometer setiap hari untuk sampai ke sekolah.\n\nLintang adalah jenius. Otaknya bekerja secepat kilat, memecahkan soal-soal matematika yang bahkan guru mereka pun kesulitan. Namun kemiskinan terus mengintai langkahnya, mengancam mimpi-mimpinya setiap saat.\n\n"Aku tidak akan pernah berhenti sekolah," kata Lintang suatu hari, matanya menyala dengan tekad yang membuat Ikal merinding. "Sekalipun aku harus berenang melewati buaya untuk sampai ke sini."` },
        { no: 3, judul: 'Bab 3 — Bu Muslimah', isi: `Bu Muslimah adalah guru terbaik yang pernah kami miliki. Dengan gaji yang hampir tidak cukup untuk makan, ia tetap mengajar dengan sepenuh hati.\n\nIa percaya bahwa setiap anak, betapapun miskinnya, berhak mendapat pendidikan yang baik. Keyakinan itulah yang membuatnya bertahan mengajar di sekolah reyot kami, tahun demi tahun.\n\nSuatu hari ia membawa sebuah globe tua ke kelas. "Anak-anak," katanya dengan suara lembut namun penuh semangat, "dunia ini luas sekali. Dan kalian bisa pergi ke mana saja kalau kalian mau belajar."\n\nKata-kata itu menancap dalam di hati kami semua, menjadi benih yang kelak akan tumbuh menjadi mimpi-mimpi besar.` },
        { no: 4, judul: 'Bab 4 — Mahar Si Seniman', isi: `[Konten halaman 4 — tersedia setelah meminjam buku]` },
        { no: 5, judul: 'Bab 5 — Lomba Cerdas Cermat', isi: `[Konten halaman 5 — tersedia setelah meminjam buku]` },
      ]
    },
    3: {
      format: 'teks',
      preview_pages: 3,
      total_pages: 10,
      judul: 'Filosofi Teras',
      penulis: 'Henry Manampiring',
      halaman: [
        { no: 1, judul: 'Pendahuluan — Menemukan Stoisisme', isi: `Buku ini lahir dari sebuah perjalanan pribadi. Suatu hari, di tengah kegelisahan hidup yang rasanya tak kunjung reda, saya menemukan sebuah filosofi kuno yang mengubah cara saya memandang dunia.\n\nFilosofil itu bernama Stoisisme — sebuah mazhab filsafat Yunani-Romawi yang mengajarkan bagaimana menjalani hidup dengan tenang, bijaksana, dan bahagia di tengah segala ketidakpastian.\n\nStoisme bukan soal menjadi robot tanpa perasaan. Ia tentang memahami mana yang bisa kita kendalikan dan mana yang tidak — lalu fokus hanya pada yang bisa kita kendalikan.` },
        { no: 2, judul: 'Bab 1 — Dikotomi Kendali', isi: `Konsep paling fundamental dalam Stoisisme adalah Dikotomi Kendali (Dichotomy of Control), yang pertama kali dirumuskan oleh Epiktetos.\n\nSederhananya: ada hal-hal yang bergantung pada kita, dan ada yang tidak.\n\nYang bergantung pada kita: pikiran, niat, keinginan, respons kita terhadap kejadian.\nYang tidak bergantung pada kita: cuaca, pendapat orang lain, kesehatan tubuh, kekayaan, reputasi.\n\nKesalahan terbesar manusia adalah menghabiskan energi untuk hal-hal di luar kendalinya — marah pada macet, stres karena pendapat orang, cemas terhadap masa depan yang belum tentu terjadi.\n\n"Bukan kejadian yang menyusahkan kita, tapi cara kita memandang kejadian itu." — Epiktetos` },
        { no: 3, judul: 'Bab 2 — Hidup Sesuai Alam', isi: `Para Stoisit percaya bahwa manusia adalah makhluk rasional — dan karena itu, hidup yang baik adalah hidup yang dijalani dengan menggunakan akal secara penuh.\n\n"Sesuai alam" dalam konteks ini bukan berarti tinggal di hutan. Ia berarti hidup sesuai dengan kodrat kita sebagai manusia: menggunakan nalar, bersikap adil, peduli pada sesama.\n\nMarcus Aurelius, kaisar Roma dan Stoisit sejati, menulis dalam catatan pribadinya: "Buang semua imajinasi. Hentikan nafsu yang menarik-narik. Batasi waktumu hanya pada masa kini. Pahami apa yang terjadi padamu dan orang lain. Analisa setiap objek dan bagi menjadi sebab dan materi. Habiskan waktumu pada hal-hal terakhirmu."` },
        { no: 4, judul: 'Bab 3 — Memento Mori', isi: `[Konten tersedia setelah meminjam buku]` },
      ]
    },
    5: {
      format: 'pdf',
      preview_pages: 3,
      total_pages: 443,
      judul: 'Sapiens',
      penulis: 'Yuval Noah Harari',
      pdf_url: 'https://www.w3.org/WAI/WCAG21/Techniques/pdf/PDF1',
    }
  };
  localStorage.setItem('konten_buku', JSON.stringify(kontenBuku));
}

// State reader
let readerState = {
  buku_id: null,
  format: null,
  current_page: 1,
  total_pages: 1,
  preview_pages: 3,
  is_preview: true,
};

// ============================================================
// BACA ONLINE — GRID
// ============================================================
function renderBacaGrid() {
  initKontenDemo();
  const q      = (document.getElementById('search-baca')?.value || '').toLowerCase();
  const kat    = document.getElementById('filter-baca-kat')?.value || '';
  const format = document.getElementById('filter-baca-format')?.value || '';

  // Gabungkan data buku dengan konten yang tersedia
  const tersedia = DB.buku.filter(b => {
    const punya = kontenBuku[b.id];
    if (!punya) return false;
    if (q && !b.judul.toLowerCase().includes(q) && !b.penulis.toLowerCase().includes(q)) return false;
    if (kat && b.kategori !== kat) return false;
    if (format && punya.format !== format) return false;
    return true;
  });

  const grid = document.getElementById('baca-grid');
  grid.innerHTML = tersedia.length ? tersedia.map(b => {
    const k = kontenBuku[b.id];
    return `
      <div class="book-card">
        <div class="book-cover" style="cursor:pointer" onclick="bukaReader(${b.id})">
          <span>${b.emoji}</span>
          <span class="book-stock" style="background:rgba(96,165,250,0.85);color:#fff">
            ${k.format === 'pdf' ? '📄 PDF' : '📝 Teks'}
          </span>
        </div>
        <div class="book-info">
          <div class="book-title">${b.judul}</div>
          <div class="book-author">${b.penulis}</div>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-top:8px">
            <span class="book-category">${b.kategori}</span>
            <span style="font-size:11px;color:var(--muted)">${k.total_pages} hal.</span>
          </div>
          <div style="margin-top:10px;display:flex;gap:6px">
            <button class="btn btn-primary btn-sm" style="flex:1;font-size:12px" onclick="bukaReader(${b.id})">
              📖 Baca Preview
            </button>
          </div>
          <div style="margin-top:6px;font-size:11px;color:var(--muted);text-align:center">
            🔒 Preview ${k.preview_pages} hal. pertama gratis
          </div>
        </div>
      </div>`;
  }).join('')
  : `<div class="empty-state" style="grid-column:1/-1">
      <div class="icon">📚</div>
      <h3>Belum ada buku tersedia</h3>
      <p>Admin belum mengupload konten untuk dibaca online</p>
    </div>`;
}

let searchBacaTimer;
function debounceSearchBaca() {
  clearTimeout(searchBacaTimer);
  searchBacaTimer = setTimeout(renderBacaGrid, 400);
}

// ============================================================
// READER
// ============================================================
function bukaReader(buku_id) {
  initKontenDemo();
  const k = kontenBuku[buku_id];
  const b = DB.buku.find(x => x.id === buku_id);
  if (!k || !b) return showToast('Konten tidak tersedia', 'error');

  readerState = {
    buku_id,
    format: k.format,
    current_page: 1,
    total_pages: Math.min(k.preview_pages, k.format === 'teks' ? k.halaman.length : k.total_pages),
    preview_pages: k.preview_pages,
    is_preview: true,
  };

  document.getElementById('reader-title').textContent  = b.judul;
  document.getElementById('reader-author').textContent = b.penulis;
  document.getElementById('reader-pinjam-btn').dataset.bukuId = buku_id;
  document.getElementById('reader-format-badge').textContent = k.format === 'pdf' ? '📄 PDF' : '📝 Teks';
  document.getElementById('reader-format-badge').className = `badge ${k.format === 'pdf' ? 'badge-approved' : 'badge-active'}`;

  if (k.format === 'pdf') {
    renderPDFPage(k);
  } else {
    renderTeksPage(k, 1);
    document.getElementById('reader-nav').classList.remove('hidden');
  }

  document.getElementById('modal-reader').classList.remove('hidden');
}

function renderTeksPage(k, pageNum) {
  const hal = k.halaman[pageNum - 1];
  if (!hal) return;

  document.getElementById('reader-pdf').classList.add('hidden');
  document.getElementById('reader-teks').classList.remove('hidden');

  const teksEl = document.getElementById('reader-teks-content');
  teksEl.innerHTML = `
    <div style="max-width:620px;margin:0 auto">
      <div style="font-family:'Playfair Display',serif;font-size:22px;font-weight:700;margin-bottom:20px;color:var(--accent)">${hal.judul}</div>
      ${hal.isi.split('\n\n').map(p => `<p style="margin-bottom:18px;color:var(--text)">${p}</p>`).join('')}
    </div>`;

  const total = readerState.total_pages;
  document.getElementById('reader-page-num').textContent = `${pageNum} / ${total}`;
  document.getElementById('reader-page-info').textContent = `Preview — Halaman ${pageNum} dari ${total} (gratis)`;
  document.getElementById('btn-prev-page').disabled = pageNum <= 1;
  document.getElementById('btn-next-page').disabled = pageNum >= total;

  // Blur overlay hanya di halaman terakhir preview
  document.getElementById('reader-blur').style.display = pageNum >= total ? 'flex' : 'none';
  document.getElementById('reader-teks').scrollTop = 0;
  readerState.current_page = pageNum;
}

function renderPDFPage(k) {
  document.getElementById('reader-teks').classList.add('hidden');
  document.getElementById('reader-pdf').classList.remove('hidden');
  document.getElementById('reader-nav').classList.add('hidden');

  const iframe = document.getElementById('reader-iframe');
  // Untuk PDF nyata, gunakan: k.pdf_url + '#page=1'
  // Demo: tampilkan placeholder
  if (k.pdf_url && k.pdf_url.startsWith('http')) {
    iframe.src = k.pdf_url;
  } else {
    iframe.srcdoc = `
      <div style="font-family:sans-serif;padding:40px;text-align:center;background:#1e1f2e;color:#f0eff4;height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px">
        <div style="font-size:52px">📄</div>
        <div style="font-size:18px;font-weight:700">Preview PDF</div>
        <div style="font-size:14px;color:#8a8ba0;max-width:360px">File PDF akan tampil di sini. Upload URL PDF yang valid di panel admin.</div>
      </div>`;
  }

  document.getElementById('reader-blur').style.display = 'flex';
  document.getElementById('reader-page-info').textContent = `Preview — ${k.preview_pages} halaman pertama (gratis) dari total ${k.total_pages} halaman`;
}

function changePage(dir) {
  const k   = kontenBuku[readerState.buku_id];
  const next = readerState.current_page + dir;
  if (next < 1 || next > readerState.total_pages) return;
  renderTeksPage(k, next);
}

function closeReader() {
  document.getElementById('modal-reader').classList.add('hidden');
  document.getElementById('reader-iframe').src = '';
}

function pinjamDariReader() {
  const buku_id = parseInt(document.getElementById('reader-pinjam-btn').dataset.bukuId);
  closeReader();
  showBookDetail(buku_id);
}

// ============================================================
// ADMIN — KONTEN BUKU
// ============================================================
function renderAdminKonten() {
  initKontenDemo();
  const rows = Object.entries(kontenBuku).map(([id, k]) => {
    const b = DB.buku.find(x => x.id === parseInt(id));
    if (!b) return '';
    return `
      <tr>
        <td><span style="font-weight:600">${b.judul}</span><br><span style="font-size:12px;color:var(--muted)">${b.penulis}</span></td>
        <td><span class="badge ${k.format==='pdf'?'badge-approved':'badge-active'}">${k.format==='pdf'?'📄 PDF':'📝 Teks'}</span></td>
        <td style="font-weight:600">${k.preview_pages} hal.</td>
        <td>${k.total_pages} hal.</td>
        <td>
          <div style="display:flex;gap:8px">
            <button class="btn btn-ghost btn-sm" onclick="bukaReader(${id})">👁️ Preview</button>
            <button class="btn btn-danger btn-sm" onclick="hapusKonten(${id})">🗑️ Hapus</button>
          </div>
        </td>
      </tr>`;
  }).join('');

  document.getElementById('admin-konten-tbody').innerHTML = rows ||
    '<tr><td colspan="5" style="text-align:center;color:var(--muted);padding:40px">Belum ada konten diupload</td></tr>';
}

function bukaModalUpload() {
  // Load daftar buku ke select
  const sel = document.getElementById('upload-buku-id');
  sel.innerHTML = DB.buku.map(b => `<option value="${b.id}">${b.judul} — ${b.penulis}</option>`).join('');
  document.getElementById('modal-upload-konten').classList.remove('hidden');
}

function toggleUploadFormat() {
  const f = document.getElementById('upload-format').value;
  document.getElementById('upload-input-teks').classList.toggle('hidden', f !== 'teks');
  document.getElementById('upload-input-pdf').classList.toggle('hidden', f !== 'pdf');
}

function simpanKontenBuku() {
  const buku_id       = parseInt(document.getElementById('upload-buku-id').value);
  const format        = document.getElementById('upload-format').value;
  const preview_pages = parseInt(document.getElementById('upload-preview-pages').value) || 3;

  if (format === 'teks') {
    const raw = document.getElementById('upload-teks-content').value.trim();
    if (!raw) return showToast('Isi konten teks tidak boleh kosong', 'error');

    // Parse teks jadi halaman (split by "Bab")
    const parts  = raw.split(/\n(?=Bab \d)/);
    const halaman = parts.map((p, i) => {
      const lines  = p.trim().split('\n');
      const judul  = lines[0].startsWith('Bab') ? lines[0] : `Halaman ${i+1}`;
      const isi    = lines.slice(1).join('\n').trim() || p.trim();
      return { no: i+1, judul, isi };
    });

    kontenBuku[buku_id] = { format:'teks', preview_pages, total_pages: halaman.length, halaman };
  } else {
    const pdf_url    = document.getElementById('upload-pdf-url').value.trim();
    const total_pages = parseInt(document.getElementById('upload-pdf-pages').value) || 1;
    if (!pdf_url) return showToast('URL PDF tidak boleh kosong', 'error');
    const b = DB.buku.find(x => x.id === buku_id);
    kontenBuku[buku_id] = { format:'pdf', preview_pages, total_pages, pdf_url, judul: b?.judul, penulis: b?.penulis };
  }

  localStorage.setItem('konten_buku', JSON.stringify(kontenBuku));
  document.getElementById('modal-upload-konten').classList.add('hidden');
  showToast('Konten berhasil disimpan!', 'success');
  renderAdminKonten();
  renderBacaGrid();
}

function hapusKonten(id) {
  delete kontenBuku[id];
  localStorage.setItem('konten_buku', JSON.stringify(kontenBuku));
  showToast('Konten dihapus', 'info');
  renderAdminKonten();
  renderBacaGrid();
}
