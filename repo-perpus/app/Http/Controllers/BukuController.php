<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Buku;
use App\Models\Perpustakaan;

// ============================================================
// BukuController
// ============================================================
class BukuController extends Controller
{
    // GET /api/buku
    public function index(Request $request)
    {
        $query = Buku::with('perpustakaan')
            ->withAvg('ulasan', 'rating')
            ->withCount('ulasan');

        if ($s = $request->search) {
            $query->where(function($q) use ($s) {
                $q->where('judul',  'like', "%$s%")
                  ->orWhere('penulis','like',"%$s%")
                  ->orWhere('isbn',   'like',"%$s%");
            });
        }
        if ($k = $request->kategori)        $query->where('kategori', $k);
        if ($p = $request->perpustakaan_id) $query->where('perpustakaan_id', $p);

        $buku = $query->orderBy('judul')->paginate(12);

        return response()->json(['status'=>'ok','data'=>$buku->items(),'meta'=>[
            'total' => $buku->total(),
            'page'  => $buku->currentPage(),
            'pages' => $buku->lastPage(),
        ]]);
    }

    // GET /api/buku/{id}
    public function show(int $id)
    {
        $buku = Buku::with(['perpustakaan','ulasan.user'])
            ->withAvg('ulasan','rating')
            ->withCount('ulasan')
            ->findOrFail($id);

        return response()->json(['status'=>'ok','data'=>$buku]);
    }
}

// ============================================================
// PerpustakaanController
// ============================================================
class PerpustakaanController extends Controller
{
    // GET /api/perpustakaan
    public function index()
    {
        $data = Perpustakaan::where('status','aktif')
            ->withCount('buku')
            ->orderBy('nama')
            ->get();

        return response()->json(['status'=>'ok','data'=>$data]);
    }

    // GET /api/perpustakaan/nearby?lat=&lon=&radius=
    public function nearby(Request $request)
    {
        $request->validate([
            'lat'    => 'required|numeric',
            'lon'    => 'required|numeric',
            'radius' => 'nullable|numeric|min:1|max:5',
        ]);

        $lat    = (float) $request->lat;
        $lon    = (float) $request->lon;
        $radius = min(5, max(1, (float) ($request->radius ?? 5)));

        $perpus = Perpustakaan::where('status','aktif')
            ->withCount('buku')
            ->get();

        $nearby = $perpus->map(function ($p) use ($lat, $lon) {
            $p->jarak_km = self::haversine($lat, $lon, $p->latitude, $p->longitude);
            return $p;
        })
        ->filter(fn($p) => $p->jarak_km <= $radius)
        ->sortBy('jarak_km')
        ->values();

        return response()->json(['status'=>'ok','data'=>$nearby,'meta'=>['radius_km'=>$radius,'total'=>$nearby->count()]]);
    }

    private static function haversine(float $lat1, float $lon1, float $lat2, float $lon2): float
    {
        $R    = 6371;
        $dLat = deg2rad($lat2 - $lat1);
        $dLon = deg2rad($lon2 - $lon1);
        $a    = sin($dLat/2)**2 + cos(deg2rad($lat1)) * cos(deg2rad($lat2)) * sin($dLon/2)**2;
        return round($R * 2 * atan2(sqrt($a), sqrt(1-$a)), 2);
    }
}
