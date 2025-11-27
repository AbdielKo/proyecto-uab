// src/app/core/guards/auth.guard.ts (VERIFICACIÓN)

import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
// No debe haber llamadas directas a localStorage aquí, solo a AuthService

export const AuthGuard: CanActivateFn = (route, state) => {
    const authService = inject(AuthService);
    const router = inject(Router);

    if (authService.isLoggedIn()) { // <-- Llama al método protegido
      return true;
    }

    router.navigate(['/auth/login']);
    return false;
};