# Contributing to PerpusDigital

Terima kasih sudah tertarik berkontribusi! Dokumen ini menjelaskan cara berkontribusi sesuai branching strategy tim.

## 🌳 Branching Strategy

```
main        ← production-ready, protected branch
  └── develop   ← integration branch
        ├── feature/auth-system
        ├── feature/peminjaman
        ├── feature/peta-leaflet
        └── fix/css-loading-bug
```

## 📝 Cara Kontribusi

1. **Fork** repository ini
2. **Clone** fork kamu secara lokal
   ```bash
   git clone https://github.com/USERNAME/perpusdigital.git
   ```
3. **Buat branch baru** dari `develop`
   ```bash
   git checkout develop
   git checkout -b feature/nama-fitur-kamu
   ```
4. **Commit** dengan format jelas
   ```bash
   git commit -m "feat: tambah fitur notifikasi email"
   ```
5. **Push** ke fork kamu
   ```bash
   git push origin feature/nama-fitur-kamu
   ```
6. Buat **Pull Request** ke branch `develop`

## ✅ Commit Message Convention

| Prefix | Kegunaan |
|--------|----------|
| `feat:` | Fitur baru |
| `fix:` | Perbaikan bug |
| `docs:` | Perubahan dokumentasi |
| `style:` | Formatting, tanpa perubahan logika |
| `refactor:` | Refactor kode |
| `test:` | Menambah/ubah test |
| `chore:` | Maintenance, dependency update |

## 🔍 Code Review Checklist

Sebelum membuat PR, pastikan:

- [ ] Kode sudah di-test secara lokal
- [ ] Tidak ada `console.log()` atau `dd()` yang tertinggal
- [ ] Mengikuti PSR-12 coding standard (PHP)
- [ ] Endpoint baru sudah didokumentasikan di README
- [ ] Tidak ada credential atau API key yang ter-commit
- [ ] Test PHPUnit pass (`php artisan test`)

## 👥 Definition of Done

- Code sudah di-review minimal 1 anggota tim lain
- Acceptance criteria pada user story terpenuhi
- Tidak ada bug Critical/High yang belum ditangani
- Demo sudah dilakukan di Sprint Review
