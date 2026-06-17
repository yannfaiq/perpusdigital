<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use App\Models\User;
use App\Models\AuthToken;

class AuthController extends Controller
{
    // POST /api/login
    public function login(Request $request)
    {
        $request->validate([
            'email'    => 'required|email',
            'password' => 'required|string',
        ]);

        $user = User::where('email', $request->email)
                    ->where('status', 'aktif')
                    ->first();

        if (!$user || !Hash::check($request->password, $user->password)) {
            return response()->json(['status'=>'error','message'=>'Email atau password salah'], 401);
        }

        $token  = bin2hex(random_bytes(32));
        $expiry = now()->addDays(7);

        AuthToken::updateOrCreate(
            ['user_id' => $user->id],
            ['token'   => hash('sha256', $token), 'expires_at' => $expiry]
        );

        return response()->json([
            'status' => 'ok',
            'token'  => $token,
            'user'   => $user->makeHidden('password'),
        ]);
    }

    // POST /api/register
    public function register(Request $request)
    {
        $request->validate([
            'nama'     => 'required|string|max:100',
            'email'    => 'required|email|unique:users,email',
            'password' => 'required|string|min:6',
            'no_hp'    => 'nullable|string|max:20',
        ]);

        $user = User::create([
            'nama'     => $request->nama,
            'email'    => $request->email,
            'password' => Hash::make($request->password),
            'no_hp'    => $request->no_hp,
        ]);

        return response()->json(['status'=>'ok','message'=>'Registrasi berhasil','user_id'=>$user->id], 201);
    }

    // POST /api/logout
    public function logout(Request $request)
    {
        $token = $request->bearerToken();
        if ($token) {
            AuthToken::where('token', hash('sha256', $token))->delete();
        }
        return response()->json(['status'=>'ok','message'=>'Logout berhasil']);
    }
}
