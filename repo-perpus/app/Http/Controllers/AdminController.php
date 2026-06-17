<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\{Buku, Peminjaman, Denda, Notifikasi, User, Perpustakaan};

class AdminController extends Controller
{
    // GET /api/admin/stats
    public function stats()
    {
        return response()->json(['status'=>'ok','data'=>[
            'total_buku'    => Buku::count(),
            'total_user'    => User::where('role','user')->count(),
            'total_pinjam'  => Peminjaman::count(),
            'pinjam_aktif'  => Peminjaman::whereIn('status',['dipinjam','disetujui'])->count(),
            'pending'       => Peminjaman::where('status','pending')->count(),
            'total_denda'   => Denda::where('status','belum_bayar')->sum('total_denda'),
            'total_perpus'  => Perpustakaan::where('status','aktif')->count(),
        ]]);
    }

    // POST /api/admin/buku
    public function tambahBuku(Request $request)
    {
        $request->validate([
            'perpustakaan_id' => 'required|exists:perpustakaan,id',
            'judul'           => 'required|string|max:200',
            'penulis'         => 'required|string|max:150',
            'stok'            => 'nullable|integer|min:1',
        ]);

        $stok = (int) ($request->stok ?? 1);
        $buku = Buku::create([
            'perpustakaan_id' => $request->perpustakaan_id,
            'isbn'            => $request->isbn,
            'judul'           => $request->judul,
            'penulis'         => $request->penulis,
            'penerbit'        => $request->penerbit,
            'tahun_terbit'    => $request->tahun_terbit,
            'kategori'        => $request->kategori,
            'deskripsi'       => $request->deskripsi,
            'stok'            => $stok,
            'stok_tersedia'   => $stok,
        ]);

        return response()->json(['status'=>'ok','message'=>'Buku berhasil ditambahkan','id'=>$buku->id], 201);
    }

    // PUT /api/admin/buku/{id}
    public function updateBuku(Request $request, int $id)
    {
        $buku = Buku::findOrFail($id);
        $buku->update($request->only(['judul','penulis','penerbit','tahun_terbit','kategori','deskripsi','stok']));
        return response()->json(['status'=>'ok','message'=>'Buku berhasil diupdate']);
    }

    // PUT /api/admin/peminjaman/{id}
    public function setujuiPinjam(Request $request, int $id)
    {
        $request->validate(['status' => 'required|in:disetujui,ditolak,dipinjam']);

        $pinjam = Peminjaman::with('buku')->findOrFail($id);
        $pinjam->update(['status' => $request->status]);

        if ($request->status === 'disetujui') {
            $pinjam->buku->decrement('stok_tersedia');
            Notifikasi::create([
                'user_id'       => $pinjam->user_id,
                'peminjaman_id' => $pinjam->id,
                'judul'         => '✅ Peminjaman Disetujui',
                'pesan'         => "Peminjaman \"{$pinjam->buku->judul}\" ({$pinjam->kode_pinjam}) disetujui. Silakan ambil di perpustakaan.",
                'tipe'          => 'info',
            ]);
        } elseif ($request->status === 'ditolak') {
            Notifikasi::create([
                'user_id'       => $pinjam->user_id,
                'peminjaman_id' => $pinjam->id,
                'judul'         => '❌ Peminjaman Ditolak',
                'pesan'         => "Maaf, peminjaman \"{$pinjam->buku->judul}\" ({$pinjam->kode_pinjam}) tidak dapat diproses.",
                'tipe'          => 'info',
            ]);
        }

        return response()->json(['status'=>'ok','message'=>'Status peminjaman diupdate']);
    }

    // PUT /api/admin/kembalikan/{id}
    public function kembalikanBuku(int $id)
    {
        $pinjam = Peminjaman::where('status','dipinjam')->findOrFail($id);
        $today  = now()->toDateString();

        $pinjam->update(['status'=>'dikembalikan','tanggal_kembali'=>$today]);
        $pinjam->buku->increment('stok_tersedia');

        // Hitung denda kalau terlambat
        $terlambat = $pinjam->tanggal_deadline->diffInDays($today, false);
        if ($terlambat < 0) {
            $hari  = abs($terlambat);
            $tarif = (int) env('TARIF_DENDA', 2000);
            $total = $hari * $tarif;

            Denda::updateOrCreate(
                ['peminjaman_id' => $pinjam->id],
                ['user_id'=>$pinjam->user_id,'hari_terlambat'=>$hari,'tarif_per_hari'=>$tarif,'total_denda'=>$total]
            );

            Notifikasi::create([
                'user_id'       => $pinjam->user_id,
                'peminjaman_id' => $pinjam->id,
                'judul'         => '💸 Denda Keterlambatan',
                'pesan'         => "Buku terlambat {$hari} hari. Denda: Rp ".number_format($total,0,',','.'),
                'tipe'          => 'denda',
            ]);
        }

        return response()->json(['status'=>'ok','message'=>'Buku berhasil dikembalikan']);
    }

    // POST /api/admin/denda/{id}/bayar
    public function bayarDenda(int $id)
    {
        $denda = Denda::where('status','belum_bayar')->findOrFail($id);
        $denda->update(['status'=>'sudah_bayar','tanggal_bayar'=>now()]);

        Notifikasi::create([
            'user_id' => $denda->user_id,
            'judul'   => '💰 Denda Lunas',
            'pesan'   => 'Denda sebesar Rp '.number_format($denda->total_denda,0,',','.').' telah dibayar.',
            'tipe'    => 'info',
        ]);

        return response()->json(['status'=>'ok','message'=>'Denda berhasil dilunasi']);
    }
}
