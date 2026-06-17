<?php

namespace Tests\Feature;

use Tests\TestCase;
use App\Models\User;
use App\Models\Buku;
use App\Models\Perpustakaan;
use App\Models\Denda;
use App\Models\Peminjaman;
use Illuminate\Foundation\Testing\RefreshDatabase;

class PeminjamanTest extends TestCase
{
    use RefreshDatabase;

    private function getAuthToken(User $user): string
    {
        $response = $this->postJson('/api/login', [
            'email'    => $user->email,
            'password' => 'password123',
        ]);
        return $response->json('token');
    }

    /** @test */
    public function user_dapat_mengajukan_pinjaman_buku_jika_stok_tersedia(): void
    {
        $perpus = Perpustakaan::factory()->create();
        $buku   = Buku::factory()->create([
            'perpustakaan_id' => $perpus->id,
            'stok_tersedia'   => 5,
        ]);
        $user   = User::factory()->create(['password' => bcrypt('password123')]);
        $token  = $this->getAuthToken($user);

        $response = $this->withHeader('Authorization', "Bearer $token")
            ->postJson('/api/peminjaman', ['buku_id' => $buku->id]);

        $response->assertStatus(201)
                 ->assertJson(['status' => 'ok'])
                 ->assertJsonStructure(['kode_pinjam', 'deadline']);

        $this->assertDatabaseHas('peminjaman', [
            'user_id' => $user->id,
            'buku_id' => $buku->id,
            'status'  => 'pending',
        ]);
    }

    /** @test */
    public function pinjaman_ditolak_jika_stok_habis(): void
    {
        $perpus = Perpustakaan::factory()->create();
        $buku   = Buku::factory()->create([
            'perpustakaan_id' => $perpus->id,
            'stok_tersedia'   => 0,
        ]);
        $user   = User::factory()->create(['password' => bcrypt('password123')]);
        $token  = $this->getAuthToken($user);

        $response = $this->withHeader('Authorization', "Bearer $token")
            ->postJson('/api/peminjaman', ['buku_id' => $buku->id]);

        $response->assertStatus(422)
                 ->assertJsonFragment(['message' => 'Stok buku tidak tersedia']);
    }

    /** @test */
    public function pinjaman_ditolak_jika_user_punya_denda_belum_bayar(): void
    {
        $perpus = Perpustakaan::factory()->create();
        $buku   = Buku::factory()->create(['perpustakaan_id' => $perpus->id, 'stok_tersedia' => 5]);
        $user   = User::factory()->create(['password' => bcrypt('password123')]);

        $pinjamLama = Peminjaman::factory()->create(['user_id' => $user->id]);
        Denda::factory()->create([
            'peminjaman_id' => $pinjamLama->id,
            'user_id'       => $user->id,
            'status'        => 'belum_bayar',
        ]);

        $token = $this->getAuthToken($user);

        $response = $this->withHeader('Authorization', "Bearer $token")
            ->postJson('/api/peminjaman', ['buku_id' => $buku->id]);

        $response->assertStatus(422)
                 ->assertJsonFragment(['message' => 'Lunasi denda sebelum meminjam buku baru']);
    }

    /** @test */
    public function pinjaman_ditolak_jika_melebihi_batas_maksimal(): void
    {
        $perpus = Perpustakaan::factory()->create();
        $buku   = Buku::factory()->create(['perpustakaan_id' => $perpus->id, 'stok_tersedia' => 5]);
        $user   = User::factory()->create(['password' => bcrypt('password123')]);

        // Buat 3 pinjaman aktif (batas maksimal)
        Peminjaman::factory()->count(3)->create([
            'user_id' => $user->id,
            'status'  => 'dipinjam',
        ]);

        $token = $this->getAuthToken($user);

        $response = $this->withHeader('Authorization', "Bearer $token")
            ->postJson('/api/peminjaman', ['buku_id' => $buku->id]);

        $response->assertStatus(422);
    }

    /** @test */
    public function admin_dapat_menyetujui_pinjaman(): void
    {
        $admin  = User::factory()->create(['role' => 'admin', 'password' => bcrypt('password123')]);
        $pinjam = Peminjaman::factory()->create(['status' => 'pending']);
        $token  = $this->getAuthToken($admin);

        $response = $this->withHeader('Authorization', "Bearer $token")
            ->putJson("/api/admin/peminjaman/{$pinjam->id}", ['status' => 'disetujui']);

        $response->assertStatus(200);
        $this->assertDatabaseHas('peminjaman', ['id' => $pinjam->id, 'status' => 'disetujui']);
    }

    /** @test */
    public function user_biasa_tidak_bisa_akses_endpoint_admin(): void
    {
        $user   = User::factory()->create(['role' => 'user', 'password' => bcrypt('password123')]);
        $pinjam = Peminjaman::factory()->create(['status' => 'pending']);
        $token  = $this->getAuthToken($user);

        $response = $this->withHeader('Authorization', "Bearer $token")
            ->putJson("/api/admin/peminjaman/{$pinjam->id}", ['status' => 'disetujui']);

        $response->assertStatus(403);
    }
}
