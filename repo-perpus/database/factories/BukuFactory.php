<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

class BukuFactory extends Factory
{
    protected $model = \App\Models\Buku::class;

    public function definition(): array
    {
        return [
            'perpustakaan_id' => \App\Models\Perpustakaan::factory(),
            'judul'           => fake()->sentence(3),
            'penulis'         => fake()->name(),
            'penerbit'        => fake()->company(),
            'kategori'        => fake()->randomElement(['Novel', 'Self-Help', 'Sejarah']),
            'stok'            => 5,
            'stok_tersedia'   => 5,
        ];
    }
}
