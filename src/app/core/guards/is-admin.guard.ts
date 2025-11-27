// src/app/core/guards/is-admin.guard.ts

import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const isAdminGuard: CanActivateFn = (route, state) => {
    const authService = inject(AuthService);
    const router = inject(Router);

    if (authService.isAdmin()) {
      return true;
    } else {
      // Si no es admin, redirigir al dashboard o mostrar un acceso denegado
      alert('Acceso denegado: Se requiere rol de Administrador.');
      router.navigate(['/main/dashboard']);
      return false;
    }
};