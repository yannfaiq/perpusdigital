<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

class DendaFactory extends Factory
{
    protected $model = \App\Models\Denda::class;

    public function definition(): array
    {
        return [
            'peminjaman_id'  => \App\Models\Peminjaman::factory(),
            'user_id'        => \App\Models\User::factory(),
            'hari_terlambat' => 3,
            'tarif_per_hari' => 2000,
            'total_denda'    => 6000,
            'status'         => 'belum_bayar',
        ];
    }
}
