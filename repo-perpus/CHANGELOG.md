# Changelog

Semua perubahan penting pada proyek PerpusDigital didokumentasikan di file ini.

## [1.0.0] - Sprint 3 — 2025

### ✅ Added
- Integrasi Leaflet.js + OpenStreetMap untuk peta perpustakaan terdekat
- Fitur baca online dengan preview 3 halaman gratis (PDF + Teks)
- Admin panel untuk upload konten buku
- Haversine formula untuk hitung jarak radius 1-5 km
- GitHub Actions CI/CD pipeline
- PHPUnit test suite (Feature & Unit tests)

### 🔧 Fixed
- CSS tidak ter-load karena folder salah lokasi (resources → public)
- DB_CONNECTION default SQLite diganti ke MySQL
- Config cache Laravel yang menyimpan nilai environment lama

### 🔐 Security
- Implementasi token SHA-256 dengan expiry 7 hari
- Role-based access control (RoleMiddleware)
- Input validation di semua endpoint POST/PUT

---

## [0.2.0] - Sprint 2 — 2025

### ✅ Added
- AuthController: login, register, logout
- BukuController: katalog dengan search & filter
- PeminjamanController: ajukan pinjam, riwayat, aktif
- DendaController: hitung denda otomatis Rp 2.000/hari
- NotifikasiController: pengingat deadline H-3 otomatis
- AdminController: setujui/tolak pinjaman, kembalikan buku, lunas denda
- Frontend SPA: dashboard, katalog, pinjaman, denda

---

## [0.1.0] - Sprint 1 — 2025

### ✅ Added
- Setup project Laravel 13
- Desain database schema (8 tabel)
- Dokumen SRS (Software Requirements Specification)
- Use case diagram, class diagram, activity diagram
- Setup repository GitHub + branching strategy
- Desain UI/UX wireframe
