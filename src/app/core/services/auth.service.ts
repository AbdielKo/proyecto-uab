import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';

import { AuthResponse } from '../models/auth-response.model';
import { UserCredentials } from '../models/user-credentials.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://localhost:3000/api/auth';
  private tokenKey = 'authToken';
  private roleKey = 'userRole';

  // Inyección de HttpClient, Router, y PLATFORM_ID (para manejo de SSR)
  constructor(
    private http: HttpClient, 
    public router: Router,
    @Inject(PLATFORM_ID) private platformId: Object
  ) { }

  // ----------------------------------------------------
  // CORE: LOGIN
  // ----------------------------------------------------
  login(credentials: UserCredentials): Observable<AuthResponse> {
    // Realiza la llamada HTTP al endpoint de login
    return this.http.post<AuthResponse>(`${this.apiUrl}/login`, credentials);
  }

  // ----------------------------------------------------
  // MANEJO DE ESTADO (PROTEGIDO CONTRA SSR/localStorage)
  // ----------------------------------------------------
  
  getToken(): string | null {
    if (isPlatformBrowser(this.platformId)) {
      return localStorage.getItem(this.tokenKey);
    }
    return null;
  }
  
  setToken(token: string): void {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem(this.tokenKey, token);
    }
  }

  setRole(role: string): void {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem(this.roleKey, role);
    }
  }

  getRole(): string | null {
    if (isPlatformBrowser(this.platformId)) {
      return localStorage.getItem(this.roleKey);
    }
    return null;
  }
  
  logout(): void {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.removeItem(this.tokenKey);
      localStorage.removeItem(this.roleKey);
    }
    this.router.navigate(['/auth/login']);
  }

  // ----------------------------------------------------
  // VERIFICACIÓN DE ESTADO
  // ----------------------------------------------------
  
  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  isAdmin(): boolean {
    const role = this.getRole();
    return role === 'Admin';
  }
}