# 📡 API Documentation — PerpusDigital

Base URL: `http://localhost:8000/api`

Semua response menggunakan format JSON dengan struktur:
```json
{ "status": "ok" | "error", "message": "...", "data": {...} }
```

---

## 🔐 Authentication

### POST /login
```json
// Request
{ "email": "admin@perpusdigital.com", "password": "admin123" }

// Response 200
{ "status": "ok", "token": "abc123...", "user": { "id": 1, "nama": "Admin", "role": "admin" } }
```

### POST /register
```json
// Request
{ "nama": "Budi", "email": "budi@email.com", "password": "rahasia123" }

// Response 201
{ "status": "ok", "message": "Registrasi berhasil", "user_id": 5 }
```

Semua endpoint di bawah ini butuh header:
```
Authorization: Bearer <token>
```

---

## 📚 Buku

### GET /buku?search=&kategori=&page=1
Daftar buku dengan pagination 12/halaman.

### GET /buku/{id}
Detail buku + ulasan.

---

## 📖 Peminjaman

### POST /peminjaman
```json
{ "buku_id": 1 }
```
Response: `{ "status": "ok", "kode_pinjam": "PJM-20250101-A1B2C", "deadline": "2025-01-15" }`

### GET /peminjaman?status=
Riwayat peminjaman user (filter optional: pending, disetujui, dipinjam, dikembalikan, ditolak)

### GET /peminjaman/aktif
Pinjaman yang sedang aktif beserta sisa hari.

---

## 💸 Denda

### GET /denda
Daftar denda user (atau semua jika admin).

---

## 🗺️ Perpustakaan

### GET /perpustakaan
Semua perpustakaan aktif.

### GET /perpustakaan/nearby?lat=&lon=&radius=1-5
Perpustakaan terdekat dalam radius tertentu, diurutkan dari jarak terdekat.

---

## ⚙️ Admin (butuh role: admin)

### GET /admin/stats
Statistik dashboard: total buku, user, pinjaman aktif, pending, denda.

### POST /admin/buku
Tambah buku baru.

### PUT /admin/peminjaman/{id}
```json
{ "status": "disetujui" }  // atau "ditolak"
```

### PUT /admin/kembalikan/{id}
Proses pengembalian buku + hitung denda otomatis jika terlambat.

### POST /admin/denda/{id}/bayar
Tandai denda sebagai lunas.

---

## ⚠️ Error Codes

| Code | Arti |
|------|------|
| 401 | Unauthorized — token tidak valid/expired |
| 403 | Forbidden — bukan role yang diizinkan |
| 404 | Data tidak ditemukan |
| 422 | Validasi gagal / business rule violation |
| 500 | Server error |
