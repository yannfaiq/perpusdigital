<?php
// ============================================================
// Jalankan: php artisan migrate --seed
// ============================================================

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

// ============================================================
// Migration: users
// ============================================================
return new class extends Migration {
    public function up(): void
    {
        Schema::create('users', function (Blueprint $table) {
            $table->id();
            $table->string('nama', 100);
            $table->string('email', 150)->unique();
            $table->string('password');
            $table->string('no_hp', 20)->nullable();
            $table->text('alamat')->nullable();
            $table->decimal('latitude', 10, 8)->nullable();
            $table->decimal('longitude', 11, 8)->nullable();
            $table->string('foto')->nullable();
            $table->enum('role', ['user','admin'])->default('user');
            $table->enum('status', ['aktif','nonaktif'])->default('aktif');
            $table->timestamps();
        });

        Schema::create('auth_tokens', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->unique()->constrained()->cascadeOnDelete();
            $table->string('token', 64);
            $table->dateTime('expires_at');
            $table->timestamps();
        });

        Schema::create('perpustakaan', function (Blueprint $table) {
            $table->id();
            $table->string('nama', 150);
            $table->text('alamat');
            $table->decimal('latitude', 10, 8);
            $table->decimal('longitude', 11, 8);
            $table->string('telepon', 20)->nullable();
            $table->string('email', 150)->nullable();
            $table->string('jam_buka', 100)->default('08:00 - 17:00');
            $table->string('foto')->nullable();
            $table->text('deskripsi')->nullable();
            $table->enum('status', ['aktif','nonaktif'])->default('aktif');
            $table->timestamps();
        });

        Schema::create('buku', function (Blueprint $table) {
            $table->id();
            $table->foreignId('perpustakaan_id')->constrained('perpustakaan')->cascadeOnDelete();
            $table->string('isbn', 20)->nullable();
            $table->string('judul', 200);
            $table->string('penulis', 150);
            $table->string('penerbit', 150)->nullable();
            $table->year('tahun_terbit')->nullable();
            $table->string('kategori', 100)->nullable();
            $table->text('deskripsi')->nullable();
            $table->string('cover')->nullable();
            $table->integer('stok')->default(1);
            $table->integer('stok_tersedia')->default(1);
            $table->timestamps();
        });

        Schema::create('peminjaman', function (Blueprint $table) {
            $table->id();
            $table->string('kode_pinjam', 20)->unique();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->foreignId('buku_id')->constrained('buku')->cascadeOnDelete();
            $table->foreignId('perpustakaan_id')->constrained('perpustakaan')->cascadeOnDelete();
            $table->date('tanggal_pinjam');
            $table->date('tanggal_deadline');
            $table->date('tanggal_kembali')->nullable();
            $table->enum('status', ['pending','disetujui','dipinjam','dikembalikan','ditolak'])->default('pending');
            $table->text('catatan')->nullable();
            $table->timestamps();
        });

        Schema::create('denda', function (Blueprint $table) {
            $table->id();
            $table->foreignId('peminjaman_id')->unique()->constrained()->cascadeOnDelete();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->integer('hari_terlambat')->default(0);
            $table->decimal('tarif_per_hari', 10, 2)->default(2000);
            $table->decimal('total_denda', 10, 2)->default(0);
            $table->enum('status', ['belum_bayar','sudah_bayar'])->default('belum_bayar');
            $table->dateTime('tanggal_bayar')->nullable();
            $table->string('bukti_bayar')->nullable();
            $table->timestamps();
        });

        Schema::create('notifikasi', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->foreignId('peminjaman_id')->nullable()->constrained()->nullOnDelete();
            $table->string('judul', 200);
            $table->text('pesan');
            $table->enum('tipe', ['deadline','denda','info','pengingat'])->default('info');
            $table->boolean('is_read')->default(false);
            $table->timestamps();
        });

        Schema::create('ulasan', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->foreignId('buku_id')->constrained('buku')->cascadeOnDelete();
            $table->tinyInteger('rating');
            $table->text('komentar')->nullable();
            $table->timestamps();
            $table->unique(['user_id','buku_id']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('ulasan');
        Schema::dropIfExists('notifikasi');
        Schema::dropIfExists('denda');
        Schema::dropIfExists('peminjaman');
        Schema::dropIfExists('buku');
        Schema::dropIfExists('perpustakaan');
        Schema::dropIfExists('auth_tokens');
        Schema::dropIfExists('users');
    }
};
