// src/app/main/components/admin/ruta-management/ruta-management.component.ts

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // Necesario para formularios
import { RutaService } from '../../../../../app/core/services/ruta.service';
import { Ruta } from '../../../../../app/core/models/ruta.model';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap'; // Para modales de Bootstrap


@Component({
  selector: 'app-ruta-management',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './ruta-management.component.html',
  styleUrls: ['./ruta-management.component.scss']
})
export class RutaManagementComponent implements OnInit {
  rutas: Ruta[] = [];
  
  currentRuta: Ruta = { origen: '', destino: '', precio_base: 0 }; 
  isEditMode: boolean = false;
  
  constructor(
    private rutaService: RutaService,
    private modalService: NgbModal 
  ) {}

  ngOnInit(): void {
    this.loadRutas();
  }

  loadRutas(): void {
    this.rutaService.getAllRutas().subscribe({
      // 2. CORRECCIÓN: Tipado explícito (data: Ruta[], err: any)
      next: (data: Ruta[]) => { 
        this.rutas = data;
      },
      error: (err: any) => { 
        console.error('Error al cargar rutas:', err);
        alert('Error al cargar las rutas. Verifique la conexión con el backend.');
      }
    });
  }

  openFormModal(content: any, ruta?: Ruta): void {
    if (ruta) {
      this.currentRuta = { ...ruta }; 
      this.isEditMode = true;
    } else {
      this.currentRuta = { origen: '', destino: '', precio_base: 0 };
      this.isEditMode = false;
    }
    this.modalService.open(content);
  }

  saveRuta(): void {
    if (this.isEditMode && this.currentRuta.id) {
      // Actualización
      this.rutaService.updateRuta(this.currentRuta.id, this.currentRuta).subscribe({
        next: () => {
          alert('Ruta actualizada con éxito.');
          this.loadRutas(); 
          this.modalService.dismissAll();
        },
        error: (err: any) => { // Tipado explícito
          console.error('Error al actualizar:', err);
          alert('Error al actualizar la ruta.');
        }
      });
    } else {
      // Creación
      this.rutaService.createRuta(this.currentRuta).subscribe({
        next: () => {
          alert('Ruta creada con éxito.');
          this.loadRutas(); 
          this.modalService.dismissAll();
        },
        error: (err: any) => { // Tipado explícito
          console.error('Error al crear:', err);
          alert('Error al crear la ruta. ¿Ya existe esa ruta?');
        }
      });
    }
  }

  deleteRuta(id: number | undefined): void {
    if (id && confirm('¿Está seguro de que desea eliminar esta ruta?')) {
      this.rutaService.deleteRuta(id).subscribe({
        next: () => {
          alert('Ruta eliminada.');
          this.loadRutas();
        },
        error: (err: any) => { // Tipado explícito
          console.error('Error al eliminar:', err);
          alert('Error al eliminar la ruta. Puede tener horarios asociados.');
        }
      });
    }
  }
}