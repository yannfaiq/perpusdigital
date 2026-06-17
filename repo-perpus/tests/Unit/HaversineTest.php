<?php

namespace Tests\Unit;

use Tests\TestCase;

class HaversineTest extends TestCase
{
    /**
     * Replikasi fungsi Haversine dari PerpustakaanController
     * untuk testing unit murni tanpa dependency database.
     */
    private function haversine(float $lat1, float $lon1, float $lat2, float $lon2): float
    {
        $R    = 6371;
        $dLat = deg2rad($lat2 - $lat1);
        $dLon = deg2rad($lon2 - $lon1);
        $a    = sin($dLat/2)**2 + cos(deg2rad($lat1)) * cos(deg2rad($lat2)) * sin($dLon/2)**2;
        return round($R * 2 * atan2(sqrt($a), sqrt(1-$a)), 2);
    }

    /** @test */
    public function jarak_dua_titik_yang_sama_adalah_nol(): void
    {
        $jarak = $this->haversine(-6.1975, 106.8455, -6.1975, 106.8455);
        $this->assertEquals(0.0, $jarak);
    }

    /** @test */
    public function jarak_antara_perpusnas_dan_perpus_jakpus_sekitar_1_km(): void
    {
        // Perpustakaan Nasional RI vs Perpustakaan Umum Jakarta Pusat
        $jarak = $this->haversine(-6.1975, 106.8455, -6.1854, 106.8452);
        $this->assertGreaterThan(0, $jarak);
        $this->assertLessThan(5, $jarak);
    }

    /** @test */
    public function jarak_yang_jauh_menghasilkan_nilai_lebih_besar(): void
    {
        // Jakarta vs Depok (lebih jauh)
        $jarakDekat = $this->haversine(-6.1975, 106.8455, -6.1854, 106.8452);
        $jarakJauh  = $this->haversine(-6.1975, 106.8455, -6.3608, 106.8316);

        $this->assertGreaterThan($jarakDekat, $jarakJauh);
    }
}
