export interface AuthResponse {
    token: string;
    rol: 'Admin' | 'Pasajero';
    message: string;
}