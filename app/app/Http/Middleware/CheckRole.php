<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class CheckRole
{
    /**
     * Handle an incoming request.
     *
     * @param  Closure(Request): (Response)  $next
     */
    public function handle(Request $request, Closure $next, string $role): Response
    {
        if (!$request->user() || $request->user()->status !== 'ativo') {
            abort(403, 'Usuário inativo ou não autenticado.');
        }

        $allowedRoles = explode('|', $role);

        if (!in_array($request->user()->role, $allowedRoles)) {
            abort(403, 'Acesso não autorizado.');
        }

        return $next($request);
    }
}
