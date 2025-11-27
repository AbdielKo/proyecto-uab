import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../../core/services/auth.service';
import { Router } from '@angular/router';

// Modelos importados para tipado
import { AuthResponse } from '../../../core/models/auth-response.model';
import { UserCredentials } from '../../../core/models/user-credentials.model';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  // Inicialización de credenciales con la estructura del modelo UserCredentials
  credentials: UserCredentials = { email: '', password: '' }; 
  errorMessage: string | null = null;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  onLogin(): void {
    this.errorMessage = null; // Limpiar mensaje de error previo

    this.authService.login(this.credentials).subscribe({
      next: (response: AuthResponse) => { 
        // 1. Guardar token y rol
        this.authService.setToken(response.token);
        this.authService.setRole(response.rol);
        
        // 2. Redirigir al dashboard principal
        this.router.navigate(['/main/dashboard']);
      },
      error: (err: any) => { 
        console.error('Login fallido:', err);
        // Mostrar mensaje de error del backend o uno genérico
        this.errorMessage = err.error?.message || 'Credenciales incorrectas o error de servidor.';
      }
    });
  }
}