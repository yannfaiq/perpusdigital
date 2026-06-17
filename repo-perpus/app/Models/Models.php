<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\{HasMany, BelongsTo};

// ============================================================
// Perpustakaan
// ============================================================
class Perpustakaan extends Model
{
    protected $table    = 'perpustakaan';
    protected $fillable = ['nama','alamat','latitude','longitude','telepon','email','jam_buka','foto','deskripsi','status'];
    protected $casts    = ['latitude'=>'float','longitude'=>'float'];

    public function buku(): HasMany { return $this->hasMany(Buku::class); }
}

// ============================================================
// Buku
// ============================================================
class Buku extends Model
{
    protected $fillable = ['perpustakaan_id','isbn','judul','penulis','penerbit','tahun_terbit','kategori','deskripsi','cover','stok','stok_tersedia'];

    public function perpustakaan(): BelongsTo { return $this->belongsTo(Perpustakaan::class); }
    public function peminjaman(): HasMany     { return $this->hasMany(Peminjaman::class); }
    public function ulasan(): HasMany         { return $this->hasMany(Ulasan::class); }

    public function getAvgRatingAttribute(): float
    {
        return round($this->ulasan()->avg('rating') ?? 0, 1);
    }
}

// ============================================================
// Peminjaman
// ============================================================
class Peminjaman extends Model
{
    protected $fillable = ['kode_pinjam','user_id','buku_id','perpustakaan_id','tanggal_pinjam','tanggal_deadline','tanggal_kembali','status','catatan'];
    protected $casts    = ['tanggal_pinjam'=>'date','tanggal_deadline'=>'date','tanggal_kembali'=>'date'];

    public function user(): BelongsTo          { return $this->belongsTo(User::class); }
    public function buku(): BelongsTo          { return $this->belongsTo(Buku::class); }
    public function perpustakaan(): BelongsTo  { return $this->belongsTo(Perpustakaan::class); }
    public function denda(): HasMany           { return $this->hasMany(Denda::class); }

    public function getSisaHariAttribute(): int
    {
        return now()->diffInDays($this->tanggal_deadline, false);
    }

    public function getHariTerlambatAttribute(): int
    {
        if ($this->tanggal_deadline >= now()->toDateString()) return 0;
        $end = $this->tanggal_kembali ?? now()->toDateString();
        return $this->tanggal_deadline->diffInDays($end);
    }
}

// ============================================================
// Denda
// ============================================================
class Denda extends Model
{
    protected $fillable = ['peminjaman_id','user_id','hari_terlambat','tarif_per_hari','total_denda','status','tanggal_bayar','bukti_bayar'];
    protected $casts    = ['total_denda'=>'float','tarif_per_hari'=>'float','tanggal_bayar'=>'datetime'];

    public function peminjaman(): BelongsTo { return $this->belongsTo(Peminjaman::class); }
    public function user(): BelongsTo       { return $this->belongsTo(User::class); }
}

// ============================================================
// Notifikasi
// ============================================================
class Notifikasi extends Model
{
    protected $table    = 'notifikasi';
    protected $fillable = ['user_id','peminjaman_id','judul','pesan','tipe','is_read'];
    protected $casts    = ['is_read'=>'boolean'];

    public function user(): BelongsTo { return $this->belongsTo(User::class); }
}

// ============================================================
// AuthToken
// ============================================================
class AuthToken extends Model
{
    protected $fillable = ['user_id','token','expires_at'];
    protected $casts    = ['expires_at'=>'datetime'];

    public function user(): BelongsTo { return $this->belongsTo(User::class); }
}

// ============================================================
// Ulasan
// ============================================================
class Ulasan extends Model
{
    protected $table    = 'ulasan';
    protected $fillable = ['user_id','buku_id','rating','komentar'];

    public function user(): BelongsTo { return $this->belongsTo(User::class); }
    public function buku(): BelongsTo { return $this->belongsTo(Buku::class); }
}
