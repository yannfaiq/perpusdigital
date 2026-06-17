<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\DB;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // Admin
        DB::table('users')->insert([
            ['nama'=>'Administrator','email'=>'admin@perpusdigital.com','password'=>Hash::make('admin123'),'role'=>'admin','status'=>'aktif','created_at'=>now(),'updated_at'=>now()],
            ['nama'=>'Budi Santoso','email'=>'budi@email.com','password'=>Hash::make('budi123'),'role'=>'user','status'=>'aktif','created_at'=>now(),'updated_at'=>now()],
        ]);

        // Perpustakaan
        DB::table('perpustakaan')->insert([
            ['nama'=>'Perpustakaan Nasional RI','alamat'=>'Jl. Salemba Raya No.28A, Jakarta Pusat','latitude'=>-6.1975,'longitude'=>106.8455,'telepon'=>'(021) 3103850','jam_buka'=>'Sen-Jum: 08:00-20:00','status'=>'aktif','created_at'=>now(),'updated_at'=>now()],
            ['nama'=>'Perpustakaan Umum Jakarta Pusat','alamat'=>'Jl. Perintis Kemerdekaan No.5, Jakarta Pusat','latitude'=>-6.1854,'longitude'=>106.8452,'telepon'=>'(021) 4204219','jam_buka'=>'Sen-Sab: 08:00-17:00','status'=>'aktif','created_at'=>now(),'updated_at'=>now()],
            ['nama'=>'Perpustakaan UI Depok','alamat'=>'Jl. Margonda Raya, Depok','latitude'=>-6.3608,'longitude'=>106.8316,'telepon'=>'(021) 7867222','jam_buka'=>'Sen-Jum: 08:00-21:00','status'=>'aktif','created_at'=>now(),'updated_at'=>now()],
            ['nama'=>'TBM Menteng','alamat'=>'Jl. HOS Cokroaminoto, Menteng, Jakarta Pusat','latitude'=>-6.2001,'longitude'=>106.8310,'telepon'=>'(021) 3143050','jam_buka'=>'Sen-Ming: 09:00-18:00','status'=>'aktif','created_at'=>now(),'updated_at'=>now()],
            ['nama'=>'Perpustakaan Daerah DKI Jakarta','alamat'=>'Jl. Perintis Kemerdekaan, Jakarta Timur','latitude'=>-6.1870,'longitude'=>106.9011,'telepon'=>'(021) 4891621','jam_buka'=>'Sen-Jum: 08:00-16:00','status'=>'aktif','created_at'=>now(),'updated_at'=>now()],
        ]);

        // Buku
        DB::table('buku')->insert([
            ['perpustakaan_id'=>1,'isbn'=>'978-602-291-435-4','judul'=>'Laskar Pelangi','penulis'=>'Andrea Hirata','penerbit'=>'Bentang Pustaka','tahun_terbit'=>2005,'kategori'=>'Novel','stok'=>5,'stok_tersedia'=>5,'created_at'=>now(),'updated_at'=>now()],
            ['perpustakaan_id'=>1,'isbn'=>'978-602-02-0493-5','judul'=>'Bumi Manusia','penulis'=>'Pramoedya Ananta Toer','penerbit'=>'Hasta Mitra','tahun_terbit'=>1980,'kategori'=>'Novel','stok'=>3,'stok_tersedia'=>3,'created_at'=>now(),'updated_at'=>now()],
            ['perpustakaan_id'=>1,'isbn'=>'978-602-424-751-8','judul'=>'Filosofi Teras','penulis'=>'Henry Manampiring','penerbit'=>'Kompas','tahun_terbit'=>2018,'kategori'=>'Self-Help','stok'=>4,'stok_tersedia'=>4,'created_at'=>now(),'updated_at'=>now()],
            ['perpustakaan_id'=>2,'isbn'=>'978-979-22-5383-4','judul'=>'Negeri 5 Menara','penulis'=>'Ahmad Fuadi','penerbit'=>'Gramedia','tahun_terbit'=>2009,'kategori'=>'Novel','stok'=>3,'stok_tersedia'=>3,'created_at'=>now(),'updated_at'=>now()],
            ['perpustakaan_id'=>2,'isbn'=>'978-602-03-2584-2','judul'=>'Atomic Habits','penulis'=>'James Clear','penerbit'=>'Gramedia','tahun_terbit'=>2019,'kategori'=>'Self-Help','stok'=>5,'stok_tersedia'=>5,'created_at'=>now(),'updated_at'=>now()],
            ['perpustakaan_id'=>3,'isbn'=>'978-602-06-3441-9','judul'=>'Sapiens','penulis'=>'Yuval Noah Harari','penerbit'=>'KPG','tahun_terbit'=>2017,'kategori'=>'Sejarah','stok'=>2,'stok_tersedia'=>2,'created_at'=>now(),'updated_at'=>now()],
            ['perpustakaan_id'=>3,'isbn'=>'978-602-481-395-7','judul'=>'The Psychology of Money','penulis'=>'Morgan Housel','penerbit'=>'Gramedia','tahun_terbit'=>2021,'kategori'=>'Keuangan','stok'=>4,'stok_tersedia'=>4,'created_at'=>now(),'updated_at'=>now()],
            ['perpustakaan_id'=>4,'isbn'=>'978-602-291-870-3','judul'=>'Pulang','penulis'=>'Tere Liye','penerbit'=>'Republika','tahun_terbit'=>2015,'kategori'=>'Novel','stok'=>3,'stok_tersedia'=>3,'created_at'=>now(),'updated_at'=>now()],
            ['perpustakaan_id'=>5,'isbn'=>'978-979-22-1249-7','judul'=>'Harry Potter dan Batu Bertuah','penulis'=>'J.K. Rowling','penerbit'=>'Gramedia','tahun_terbit'=>2000,'kategori'=>'Fantasi','stok'=>2,'stok_tersedia'=>2,'created_at'=>now(),'updated_at'=>now()],
        ]);
    }
}
