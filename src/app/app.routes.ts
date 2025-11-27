// src/app/app.routes.ts

import { Routes } from '@angular/router';
import { AuthGuard } from './core/guards/auth.guard'; // Lo crearemos en el paso 5

export const routes: Routes = [
  // Ruta por defecto: Redirige a login si no está logueado, o al dashboard si lo está
  { path: '', redirectTo: 'main/dashboard', pathMatch: 'full' },
  
  // Módulo de Autenticación
  { 
    path: 'auth', 
    loadChildren: () => import('./auth/auth.routes').then(m => m.AUTH_ROUTES) 
  },
  
  // Módulo Principal (Protegido)
  {
    path: 'main',
    // Carga perezosa de las rutas del main module
    loadChildren: () => import('./main/main.routes').then(m => m.MAIN_ROUTES),
    canActivate: [AuthGuard] // Protege todas las rutas bajo /main
  },
  
  // Ruta comodín para 404
  { path: '**', redirectTo: 'main/dashboard' } 
];