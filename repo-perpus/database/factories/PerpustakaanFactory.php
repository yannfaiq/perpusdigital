<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

class PerpustakaanFactory extends Factory
{
    protected $model = \App\Models\Perpustakaan::class;

    public function definition(): array
    {
        return [
            'nama'      => fake()->company() . ' Library',
            'alamat'    => fake()->address(),
            'latitude'  => fake()->latitude(-6.5, -6.0),
            'longitude' => fake()->longitude(106.6, 107.0),
            'jam_buka'  => '08:00 - 17:00',
            'status'    => 'aktif',
        ];
    }
}
