<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use App\Models\AuthToken;

class AuthTokenMiddleware
{
    public function handle(Request $request, Closure $next)
    {
        $token = $request->bearerToken();

        if (!$token) {
            return response()->json(['status' => 'error', 'message' => 'Unauthorized'], 401);
        }

        $authToken = AuthToken::where('token', hash('sha256', $token))
            ->where('expires_at', '>', now())
            ->with('user')
            ->first();

        if (!$authToken || !$authToken->user || $authToken->user->status !== 'aktif') {
            return response()->json(['status' => 'error', 'message' => 'Token tidak valid atau expired'], 401);
        }

        $request->merge(['_auth_user' => $authToken->user]);
        $request->setUserResolver(fn() => $authToken->user);

        return $next($request);
    }
}
