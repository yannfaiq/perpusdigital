<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\BukuController;
use App\Http\Controllers\PerpustakaanController;
use App\Http\Controllers\PeminjamanController;
use App\Http\Controllers\DendaController;
use App\Http\Controllers\NotifikasiController;
use App\Http\Controllers\ProfilController;
use App\Http\Controllers\AdminController;

// ============================================================
// PUBLIC ROUTES
// ============================================================
Route::post('/login',    [AuthController::class, 'login']);
Route::post('/register', [AuthController::class, 'register']);

// ============================================================
// PROTECTED ROUTES (butuh login)
// ============================================================
Route::middleware('auth.token')->group(function () {

    Route::post('/logout', [AuthController::class, 'logout']);

    // Buku
    Route::get('/buku',         [BukuController::class, 'index']);
    Route::get('/buku/{id}',    [BukuController::class, 'show']);

    // Perpustakaan
    Route::get('/perpustakaan',        [PerpustakaanController::class, 'index']);
    Route::get('/perpustakaan/nearby', [PerpustakaanController::class, 'nearby']);

    // Peminjaman
    Route::get('/peminjaman',        [PeminjamanController::class, 'index']);
    Route::get('/peminjaman/aktif',  [PeminjamanController::class, 'aktif']);
    Route::post('/peminjaman',       [PeminjamanController::class, 'store']);

    // Denda
    Route::get('/denda', [DendaController::class, 'index']);

    // Notifikasi
    Route::get('/notifikasi',      [NotifikasiController::class, 'index']);
    Route::put('/notifikasi/baca', [NotifikasiController::class, 'baca']);

    // Profil
    Route::get('/profil',  [ProfilController::class, 'show']);
    Route::put('/profil',  [ProfilController::class, 'update']);

    // ============================================================
    // ADMIN ONLY ROUTES
    // ============================================================
    Route::middleware('role:admin')->group(function () {
        Route::get('/admin/stats',              [AdminController::class, 'stats']);
        Route::post('/admin/buku',              [AdminController::class, 'tambahBuku']);
        Route::put('/admin/buku/{id}',          [AdminController::class, 'updateBuku']);
        Route::put('/admin/peminjaman/{id}',    [AdminController::class, 'setujuiPinjam']);
        Route::put('/admin/kembalikan/{id}',    [AdminController::class, 'kembalikanBuku']);
        Route::post('/admin/denda/{id}/bayar',  [AdminController::class, 'bayarDenda']);
    });
});
