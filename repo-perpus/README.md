# 📚 PerpusDigital — Smart Library Digital System

> Sistem Perpustakaan Digital berbasis Web | INF312 Software Engineering  
> Universitas Pembangunan Jaya | Semester Genap TA 2025/2026

![Laravel](https://img.shields.io/badge/Laravel-13.x-FF2D20?style=for-the-badge&logo=laravel&logoColor=white)
![PHP](https://img.shields.io/badge/PHP-8.3-777BB4?style=for-the-badge&logo=php&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-8.0-4479A1?style=for-the-badge&logo=mysql&logoColor=white)
![Leaflet](https://img.shields.io/badge/Leaflet.js-1.9-199900?style=for-the-badge&logo=leaflet&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

---

## 📋 Deskripsi Proyek

**PerpusDigital** adalah sistem perpustakaan digital berbasis web yang dikembangkan sebagai proyek akhir mata kuliah **INF312 Software Engineering** menggunakan pendekatan **Agile/Scrum** dan prinsip **Secure Software Engineering**.

### 🎯 Fitur Utama

| Fitur | Deskripsi |
|-------|-----------|
| 📖 **Pinjam Online** | Ajukan peminjaman buku dari mana saja |
| 🔔 **Notifikasi Deadline** | Pengingat otomatis H-3 sebelum batas pengembalian |
| 💸 **Denda Otomatis** | Rp 2.000/hari keterlambatan, terhitung otomatis |
| 🗺️ **Peta Terdekat** | Cari perpustakaan dalam radius 1-5 km (Leaflet.js) |
| 📄 **Baca Online** | Preview 3 halaman gratis (PDF + Teks) |
| 🔐 **Aman & Andal** | Token SHA-256, bcrypt, Role-based Access Control |
| ⚙️ **Panel Admin** | Kelola buku, pinjaman, denda, konten buku |

---

## 🏗️ Arsitektur Sistem

```
┌─────────────────────────────────────────────────────┐
│          PRESENTATION LAYER                          │
│   HTML5 + CSS3 + JavaScript (SPA)                   │
│   Dashboard · Katalog · Pinjaman · Peta · Admin     │
├─────────────────────────────────────────────────────┤
│          APPLICATION LAYER                           │
│   Laravel 13 (PHP 8.3) — REST API                   │
│   AuthController · BukuController · AdminController  │
│   AuthTokenMiddleware · RoleMiddleware               │
├─────────────────────────────────────────────────────┤
│          DATA LAYER                                  │
│   MySQL — 8 Tabel Relasional                        │
│   users · buku · peminjaman · denda · notifikasi    │
├─────────────────────────────────────────────────────┤
│          EXTERNAL SERVICES                           │
│   Leaflet.js + OpenStreetMap (Peta Gratis)          │
└─────────────────────────────────────────────────────┘
```

---

## 🚀 Cara Instalasi

### Prerequisites
- PHP 8.1+
- Composer
- MySQL 8.0+
- Node.js (opsional, untuk asset)

### Langkah Instalasi

```bash
# 1. Clone repository
git clone https://github.com/USERNAME/perpusdigital.git
cd perpusdigital

# 2. Install dependensi PHP
composer install

# 3. Copy file environment
cp .env.example .env

# 4. Generate application key
php artisan key:generate

# 5. Konfigurasi database di .env
# DB_CONNECTION=mysql
# DB_HOST=127.0.0.1
# DB_PORT=3306
# DB_DATABASE=perpustakaan_digital
# DB_USERNAME=root
# DB_PASSWORD=

# 6. Jalankan migrasi + seeder
php artisan migrate --seed

# 7. Jalankan server
php artisan serve
```

### Akses Aplikasi

Buka browser: `http://localhost:8000`

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@perpusdigital.com | admin123 |
| User | budi@email.com | budi123 |

---

## 📁 Struktur Proyek

```
perpusdigital/
├── app/
│   ├── Http/
│   │   ├── Controllers/
│   │   │   ├── AuthController.php
│   │   │   ├── BukuController.php
│   │   │   ├── PeminjamanController.php
│   │   │   └── AdminController.php
│   │   └── Middleware/
│   │       ├── AuthTokenMiddleware.php
│   │       └── RoleMiddleware.php
│   └── Models/
│       ├── User.php
│       ├── Buku.php
│       ├── Perpustakaan.php
│       ├── Peminjaman.php
│       ├── Denda.php
│       ├── Notifikasi.php
│       └── AuthToken.php
├── database/
│   ├── migrations/
│   └── seeders/
├── public/
│   ├── index.html       ← Frontend SPA
│   ├── css/style.css
│   └── js/app.js
├── routes/
│   └── api.php
├── tests/
│   ├── Feature/
│   └── Unit/
└── .github/
    └── workflows/
        └── ci.yml       ← GitHub Actions CI/CD
```

---

## 🔌 API Endpoints

### Public
| Method | Endpoint | Deskripsi |
|--------|----------|-----------|
| POST | `/api/login` | Login user |
| POST | `/api/register` | Registrasi akun |

### Protected (Bearer Token)
| Method | Endpoint | Deskripsi |
|--------|----------|-----------|
| GET | `/api/buku` | Katalog buku + filter |
| GET | `/api/buku/{id}` | Detail buku |
| GET | `/api/perpustakaan/nearby` | Perpustakaan terdekat |
| POST | `/api/peminjaman` | Ajukan pinjaman |
| GET | `/api/peminjaman` | Riwayat pinjaman |
| GET | `/api/denda` | Daftar denda |
| GET | `/api/notifikasi` | Notifikasi user |
| GET/PUT | `/api/profil` | Profil user |

### Admin Only
| Method | Endpoint | Deskripsi |
|--------|----------|-----------|
| GET | `/api/admin/stats` | Statistik sistem |
| POST | `/api/admin/buku` | Tambah buku |
| PUT | `/api/admin/peminjaman/{id}` | Setujui/tolak |
| PUT | `/api/admin/kembalikan/{id}` | Kembalikan buku |
| POST | `/api/admin/denda/{id}/bayar` | Lunas denda |

---

## 🧪 Testing

```bash
# Jalankan semua test
php artisan test

# Jalankan test spesifik
php artisan test --filter AuthTest
php artisan test --filter PeminjamanTest

# Dengan coverage
php artisan test --coverage
```

---

## 🔐 Security

- ✅ Token autentikasi SHA-256 (expiry 7 hari)
- ✅ Password hashing bcrypt (cost factor 10)
- ✅ Input validation Laravel `$request->validate()`
- ✅ SQL injection prevention via Eloquent ORM
- ✅ Role-based access control (RBAC)
- ✅ CORS protection via HandleCors middleware
- ⚠️ Rekomendasi production: aktifkan HTTPS + rate limiting

---

## 📊 Tech Stack

| Layer | Teknologi |
|-------|-----------|
| Backend | Laravel 13 (PHP 8.3) |
| Database | MySQL 8.0 via phpMyAdmin |
| Frontend | HTML5 + CSS3 + Vanilla JS (SPA) |
| Peta | Leaflet.js + OpenStreetMap |
| Auth | Custom Token SHA-256 |
| CI/CD | GitHub Actions |
| Dev Server | Laragon / XAMPP |

---

## 👥 Tim Pengembang

| Nama | Peran | Sprint |
|------|-------|--------|
| Ziyan | Product Owner / Dev Lead | All |
| Anggota 2 | Scrum Master | All |
| Anggota 3 | Backend Developer | Sprint 2-3 |
| Anggota 4 | Frontend Developer | Sprint 2-3 |
| Anggota 5 | QA / Security | Sprint 3 |

---

## 📄 Lisensi

MIT License © 2025 PerpusDigital Team

---

## 🙏 Acknowledgements

- Dosen Pengampu: **Riny Nurhajati, S.T., M.T.I.**
- Universitas Pembangunan Jaya
- Laravel Framework
- Leaflet.js & OpenStreetMap Contributors
