import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api';
import { Personaje } from '../../models/personaje.model';
import { PersonajeCard } from '../../components/personaje-card/personaje-card';
import { ModalDetalle } from '../../components/modal-detalle/modal-detalle';

@Component({
  selector: 'app-personajes',
  standalone: true,
  imports: [CommonModule, FormsModule, PersonajeCard, ModalDetalle],
  templateUrl: './personajes.html',
  styleUrl: './personajes.css'
})
export class Personajes implements OnInit {
  personajes: Personaje[] = [];
  categorias: string[] = [];
  categoriaSeleccionada: string = '';
  busqueda: string = '';
  loading: boolean = false;
  error: string = '';
  
  modalAbierto: boolean = false;
  personajeSeleccionado: Personaje | null = null;

  constructor(private apiService: ApiService) {}

  ngOnInit() {
    this.cargarPersonajes();
    this.cargarCategorias();
  }

  cargarPersonajes() {
    this.loading = true;
    this.error = '';
    
    this.apiService.getAllPersonajes().subscribe({
      next: (data) => {
        this.personajes = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Error al cargar los personajes. Verifica que el backend esté funcionando.';
        this.loading = false;
        console.error('Error:', err);
      }
    });
  }

  cargarCategorias() {
    this.apiService.getCategoriasPersonajes().subscribe({
      next: (data) => {
        this.categorias = data;
      },
      error: (err) => {
        console.error('Error al cargar categorías:', err);
      }
    });
  }

  buscarPersonajes() {
    if (!this.busqueda.trim()) {
      this.cargarPersonajes();
      return;
    }

    this.loading = true;
    this.error = '';

    this.apiService.buscarPersonajes(this.busqueda).subscribe({
      next: (data) => {
        this.personajes = data;
        this.loading = false;
        
        if (data.length === 0) {
          this.error = `No se encontraron personajes con el nombre "${this.busqueda}"`;
        }
      },
      error: (err) => {
        this.error = 'Error al buscar personajes';
        this.loading = false;
        console.error('Error:', err);
      }
    });
  }

  filtrarPorCategoria() {
    if (!this.categoriaSeleccionada) {
      this.cargarPersonajes();
      return;
    }

    this.loading = true;
    this.error = '';

    this.apiService.getPersonajesPorCategoria(this.categoriaSeleccionada).subscribe({
      next: (data) => {
        this.personajes = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Error al filtrar por categoría';
        this.loading = false;
        console.error('Error:', err);
      }
    });
  }

  getImageUrl(rutaRelativa: string): string {
    return this.apiService.getImageUrl(rutaRelativa);
  }

  abrirModal(personaje: Personaje) {
    this.personajeSeleccionado = personaje;
    this.modalAbierto = true;
  }

  cerrarModal() {
    this.modalAbierto = false;
    this.personajeSeleccionado = null;
  }
}