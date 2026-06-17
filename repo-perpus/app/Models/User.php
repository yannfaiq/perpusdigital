<?php
// ============================================================
// app/Models/User.php
// ============================================================
namespace App\Models;

use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Database\Eloquent\Relations\HasMany;

class User extends Authenticatable
{
    protected $fillable = ['nama','email','password','no_hp','alamat','latitude','longitude','foto','role','status'];
    protected $hidden   = ['password'];
    protected $casts    = ['latitude'=>'float','longitude'=>'float'];

    public function peminjaman(): HasMany  { return $this->hasMany(Peminjaman::class); }
    public function denda(): HasMany       { return $this->hasMany(Denda::class); }
    public function notifikasi(): HasMany  { return $this->hasMany(Notifikasi::class); }
    public function authTokens(): HasMany  { return $this->hasMany(AuthToken::class); }
}
