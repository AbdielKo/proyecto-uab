// src/app/main/main.routes.ts

import { Routes } from '@angular/router';
import { MainLayoutComponent } from './components/main-layout/main-layout.component';
import { DashboardComponent } from './components/dashboard/dashboard.component'; 
import { isAdminGuard } from '../core/guards/is-admin.guard';

export const MAIN_ROUTES: Routes = [
    {
        path: '',
        component: MainLayoutComponent, // <-- Usa el layout como componente principal
        children: [
            { 
                path: 'dashboard', 
                // Usamos loadComponent en lugar de component para mejor rendimiento
                loadComponent: () => import('./components/dashboard/dashboard.component').then(m => m.DashboardComponent) 
            },
            {
                path: 'admin/rutas',
                loadComponent: () => import('./components/admin/ruta-management/ruta-management.component').then(m => m.RutaManagementComponent),
                canActivate: [isAdminGuard] // <-- ¡Proteger solo para Admin!
            },
            // Aquí irán las rutas protegidas para Rutas, Horarios, Reportes, etc.
            
            { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
        ]
    }
];