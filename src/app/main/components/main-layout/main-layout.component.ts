// src/app/main/components/main-layout/main-layout.component.ts

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { NgbDropdownModule } from '@ng-bootstrap/ng-bootstrap'; 

@Component({
  selector: 'app-main-layout',
  standalone: true,
  // ¡IMPORTANTE! Asegúrate de tener NgbDropdownModule aquí
  imports: [CommonModule, RouterModule, NgbDropdownModule], 
  templateUrl: './main-layout.component.html',
  styleUrls: ['./main-layout.component.scss']
})
export class MainLayoutComponent {
  
  constructor(private authService: AuthService) {}

  logout(): void {
    this.authService.logout();
  }
  
  // Devuelve true si el rol en localStorage es 'Admin'
  isAdmin(): boolean {
    return this.authService.isAdmin();
  }
}