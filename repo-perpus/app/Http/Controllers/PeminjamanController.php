<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\{Peminjaman, Denda, Notifikasi, Buku, User};
use Illuminate\Support\Str;

// ============================================================
// PeminjamanController
// ============================================================
class PeminjamanController extends Controller
{
    // GET /api/peminjaman
    public function index(Request $request)
    {
        $user  = $request->user();
        $query = Peminjaman::with(['buku','perpustakaan','denda'])
            ->where('user_id', $user->id);

        if ($s = $request->status) $query->where('status', $s);

        $data = $query->orderByDesc('created_at')->get()
            ->map(fn($p) => array_merge($p->toArray(), [
                'sisa_hari'      => $p->sisa_hari,
                'hari_terlambat' => $p->hari_terlambat,
            ]));

        return response()->json(['status'=>'ok','data'=>$data]);
    }

    // GET /api/peminjaman/aktif
    public function aktif(Request $request)
    {
        $data = Peminjaman::with(['buku','perpustakaan','denda'])
            ->where('user_id', $request->user()->id)
            ->whereIn('status', ['disetujui','dipinjam'])
            ->orderBy('tanggal_deadline')
            ->get()
            ->map(fn($p) => array_merge($p->toArray(), [
                'sisa_hari'      => $p->sisa_hari,
                'hari_terlambat' => $p->hari_terlambat,
            ]));

        return response()->json(['status'=>'ok','data'=>$data]);
    }

    // POST /api/peminjaman
    public function store(Request $request)
    {
        $request->validate(['buku_id' => 'required|integer|exists:buku,id']);

        $user   = $request->user();
        $buku   = Buku::findOrFail($request->buku_id);

        // Cek stok
        if ($buku->stok_tersedia < 1) {
            return response()->json(['status'=>'error','message'=>'Stok buku tidak tersedia'], 422);
        }

        // Cek denda belum bayar
        $hasDenda = Denda::where('user_id', $user->id)->where('status','belum_bayar')->exists();
        if ($hasDenda) {
            return response()->json(['status'=>'error','message'=>'Lunasi denda sebelum meminjam buku baru'], 422);
        }

        // Cek batas pinjam
        $aktif = Peminjaman::where('user_id', $user->id)->whereIn('status',['pending','disetujui','dipinjam'])->count();
        if ($aktif >= (int) env('MAX_BUKU_DIPINJAM', 3)) {
            return response()->json(['status'=>'error','message'=>'Maksimal '.env('MAX_BUKU_DIPINJAM',3).' buku dipinjam bersamaan'], 422);
        }

        $tglPinjam  = now()->toDateString();
        $deadline   = now()->addDays((int) env('MAX_HARI_PINJAM', 14))->toDateString();
        $kode       = 'PJM-'.date('Ymd').'-'.strtoupper(Str::random(5));

        $pinjam = Peminjaman::create([
            'kode_pinjam'      => $kode,
            'user_id'          => $user->id,
            'buku_id'          => $buku->id,
            'perpustakaan_id'  => $buku->perpustakaan_id,
            'tanggal_pinjam'   => $tglPinjam,
            'tanggal_deadline' => $deadline,
            'status'           => 'pending',
        ]);

        Notifikasi::create([
            'user_id'       => $user->id,
            'peminjaman_id' => $pinjam->id,
            'judul'         => 'Peminjaman Diajukan',
            'pesan'         => "Pengajuan buku \"{$buku->judul}\" (Kode: {$kode}) sedang diproses. Deadline: {$deadline}.",
            'tipe'          => 'info',
        ]);

        return response()->json(['status'=>'ok','message'=>'Peminjaman berhasil diajukan','kode_pinjam'=>$kode,'deadline'=>$deadline], 201);
    }
}

// ============================================================
// DendaController
// ============================================================
class DendaController extends Controller
{
    // GET /api/denda
    public function index(Request $request)
    {
        $user    = $request->user();
        $isAdmin = $user->role === 'admin';

        $query = Denda::with(['peminjaman.buku','user']);
        if (!$isAdmin) $query->where('user_id', $user->id);

        $data = $query->orderByDesc('created_at')->get();
        return response()->json(['status'=>'ok','data'=>$data]);
    }
}

// ============================================================
// NotifikasiController
// ============================================================
class NotifikasiController extends Controller
{
    // GET /api/notifikasi
    public function index(Request $request)
    {
        $user = $request->user();

        // Auto-generate pengingat deadline H-3
        $aktif = Peminjaman::where('user_id', $user->id)
            ->whereIn('status', ['disetujui','dipinjam'])
            ->whereBetween('tanggal_deadline', [now()->toDateString(), now()->addDays(3)->toDateString()])
            ->with('buku')
            ->get();

        foreach ($aktif as $p) {
            $exists = Notifikasi::where('user_id', $user->id)
                ->where('peminjaman_id', $p->id)
                ->where('tipe', 'deadline')
                ->whereDate('created_at', today())
                ->exists();

            if (!$exists) {
                $sisa = now()->diffInDays($p->tanggal_deadline);
                Notifikasi::create([
                    'user_id'       => $user->id,
                    'peminjaman_id' => $p->id,
                    'judul'         => $sisa === 0 ? '⚠️ Kembalikan Hari Ini!' : "⏰ Deadline dalam {$sisa} hari",
                    'pesan'         => "Buku \"{$p->buku->judul}\" harus dikembalikan ".($sisa===0?'hari ini':"dalam {$sisa} hari")." ({$p->tanggal_deadline}).",
                    'tipe'          => 'deadline',
                ]);
            }
        }

        $notif  = Notifikasi::where('user_id', $user->id)->orderByDesc('created_at')->limit(50)->get();
        $unread = $notif->where('is_read', false)->count();

        return response()->json(['status'=>'ok','data'=>$notif,'unread'=>$unread]);
    }

    // PUT /api/notifikasi/baca
    public function baca(Request $request)
    {
        $user = $request->user();
        $id   = $request->id;

        $query = Notifikasi::where('user_id', $user->id);
        if ($id) $query->where('id', $id);
        $query->update(['is_read' => true]);

        return response()->json(['status'=>'ok']);
    }
}

// ============================================================
// ProfilController
// ============================================================
class ProfilController extends Controller
{
    // GET /api/profil
    public function show(Request $request)
    {
        $user  = $request->user();
        $stats = [
            'total'   => Peminjaman::where('user_id',$user->id)->count(),
            'aktif'   => Peminjaman::where('user_id',$user->id)->whereIn('status',['dipinjam','disetujui'])->count(),
            'selesai' => Peminjaman::where('user_id',$user->id)->where('status','dikembalikan')->count(),
        ];
        return response()->json(['status'=>'ok','data'=>array_merge($user->makeHidden('password')->toArray(),['stats'=>$stats])]);
    }

    // PUT /api/profil
    public function update(Request $request)
    {
        $user = $request->user();
        $data = $request->only(['nama','no_hp','alamat','latitude','longitude']);
        if ($pw = $request->password) {
            if (strlen($pw) < 6) return response()->json(['status'=>'error','message'=>'Password minimal 6 karakter'], 422);
            $data['password'] = bcrypt($pw);
        }
        $user->update($data);
        return response()->json(['status'=>'ok','message'=>'Profil berhasil diupdate']);
    }
}
