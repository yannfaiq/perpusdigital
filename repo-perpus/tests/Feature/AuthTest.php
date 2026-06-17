<?php

namespace Tests\Feature;

use Tests\TestCase;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;

class AuthTest extends TestCase
{
    use RefreshDatabase;

    /** @test */
    public function user_dapat_login_dengan_kredensial_valid(): void
    {
        $user = User::factory()->create([
            'email'    => 'test@perpusdigital.com',
            'password' => Hash::make('password123'),
        ]);

        $response = $this->postJson('/api/login', [
            'email'    => 'test@perpusdigital.com',
            'password' => 'password123',
        ]);

        $response->assertStatus(200)
                 ->assertJson(['status' => 'ok'])
                 ->assertJsonStructure(['token', 'user']);
    }

    /** @test */
    public function login_gagal_dengan_password_salah(): void
    {
        User::factory()->create([
            'email'    => 'test@perpusdigital.com',
            'password' => Hash::make('password123'),
        ]);

        $response = $this->postJson('/api/login', [
            'email'    => 'test@perpusdigital.com',
            'password' => 'salahpassword',
        ]);

        $response->assertStatus(401)
                 ->assertJson(['status' => 'error']);
    }

    /** @test */
    public function register_berhasil_dengan_data_valid(): void
    {
        $response = $this->postJson('/api/register', [
            'nama'     => 'User Baru',
            'email'    => 'baru@perpusdigital.com',
            'password' => 'password123',
        ]);

        $response->assertStatus(201)
                 ->assertJson(['status' => 'ok']);

        $this->assertDatabaseHas('users', ['email' => 'baru@perpusdigital.com']);
    }

    /** @test */
    public function register_gagal_jika_email_sudah_terdaftar(): void
    {
        User::factory()->create(['email' => 'sudahada@perpusdigital.com']);

        $response = $this->postJson('/api/register', [
            'nama'     => 'User Lain',
            'email'    => 'sudahada@perpusdigital.com',
            'password' => 'password123',
        ]);

        $response->assertStatus(422);
    }

    /** @test */
    public function akses_endpoint_terproteksi_tanpa_token_ditolak(): void
    {
        $response = $this->getJson('/api/profil');

        $response->assertStatus(401);
    }
}
