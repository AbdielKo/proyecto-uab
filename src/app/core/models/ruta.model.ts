// src/app/core/models/ruta.model.ts

export interface Ruta {
  id?: number; // Opcional, solo existe en rutas ya guardadas
  origen: string;
  destino: string;
  precio_base: number;
  createdAt?: string;
  updatedAt?: string;
}