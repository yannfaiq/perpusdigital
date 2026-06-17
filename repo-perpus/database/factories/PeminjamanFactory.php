<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

class PeminjamanFactory extends Factory
{
    protected $model = \App\Models\Peminjaman::class;

    public function definition(): array
    {
        return [
            'kode_pinjam'      => 'PJM-' . fake()->unique()->numerify('########'),
            'user_id'          => \App\Models\User::factory(),
            'buku_id'          => \App\Models\Buku::factory(),
            'perpustakaan_id'  => \App\Models\Perpustakaan::factory(),
            'tanggal_pinjam'   => now()->toDateString(),
            'tanggal_deadline' => now()->addDays(14)->toDateString(),
            'status'           => 'pending',
        ];
    }
}
