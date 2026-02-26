import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Personaje } from '../models/personaje.model';
import { Lugar } from '../models/lugar.model';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private apiUrl = 'http://localhost:3000/api';

  constructor(private http: HttpClient) { }

  // ========== PERSONAJES ==========
  getAllPersonajes(): Observable<Personaje[]> {
    return this.http.get<Personaje[]>(`${this.apiUrl}/personajes`);
  }

  buscarPersonajes(nombre: string): Observable<Personaje[]> {
    return this.http.get<Personaje[]>(`${this.apiUrl}/personajes/buscar/${nombre}`);
  }

  getPersonajesPorCategoria(categoria: string): Observable<Personaje[]> {
    return this.http.get<Personaje[]>(`${this.apiUrl}/personajes/categoria/${categoria}`);
  }

  getCategoriasPersonajes(): Observable<string[]> {
    return this.http.get<string[]>(`${this.apiUrl}/personajes/categorias`);
  }

  // ========== LUGARES ==========
  getAllLugares(): Observable<Lugar[]> {
    return this.http.get<Lugar[]>(`${this.apiUrl}/lugares`);
  }

  buscarLugares(nombre: string): Observable<Lugar[]> {
    return this.http.get<Lugar[]>(`${this.apiUrl}/lugares/buscar/${nombre}`);
  }

  getLugaresPorCategoria(categoria: string): Observable<Lugar[]> {
    return this.http.get<Lugar[]>(`${this.apiUrl}/lugares/categoria/${categoria}`);
  }

  getCategoriasLugares(): Observable<string[]> {
    return this.http.get<string[]>(`${this.apiUrl}/lugares/categorias`);
  }

  // ========== CONSTRUIR URL DE IMAGEN ==========
  getImageUrl(rutaRelativa: string): string {
    return `http://localhost:3000/${rutaRelativa}`;
  }
}