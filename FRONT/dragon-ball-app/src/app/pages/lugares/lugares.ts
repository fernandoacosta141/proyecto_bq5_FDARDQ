import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api';
import { Lugar } from '../../models/lugar.model';
import { LugarCard } from '../../components/lugar-card/lugar-card';
import { ModalDetalle } from '../../components/modal-detalle/modal-detalle';

@Component({
  selector: 'app-lugares',
  standalone: true,
  imports: [CommonModule, FormsModule, LugarCard, ModalDetalle],
  templateUrl: './lugares.html',
  styleUrl: './lugares.css'
})
export class Lugares implements OnInit {
  lugares: Lugar[] = [];
  categorias: string[] = [];
  categoriaSeleccionada: string = '';
  busqueda: string = '';
  loading: boolean = false;
  error: string = '';
  
  modalAbierto: boolean = false;
  lugarSeleccionado: Lugar | null = null;

  constructor(private apiService: ApiService) {}

  ngOnInit() {
    this.cargarLugares();
    this.cargarCategorias();
  }

  cargarLugares() {
    this.loading = true;
    this.error = '';
    
    this.apiService.getAllLugares().subscribe({
      next: (data) => {
        this.lugares = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Error al cargar los lugares. Verifica que el backend esté funcionando.';
        this.loading = false;
        console.error('Error:', err);
      }
    });
  }

  cargarCategorias() {
    this.apiService.getCategoriasLugares().subscribe({
      next: (data) => {
        this.categorias = data;
      },
      error: (err) => {
        console.error('Error al cargar categorías:', err);
      }
    });
  }

  buscarLugares() {
    if (!this.busqueda.trim()) {
      this.cargarLugares();
      return;
    }

    this.loading = true;
    this.error = '';

    this.apiService.buscarLugares(this.busqueda).subscribe({
      next: (data) => {
        this.lugares = data;
        this.loading = false;
        
        if (data.length === 0) {
          this.error = `No se encontraron lugares con el nombre "${this.busqueda}"`;
        }
      },
      error: (err) => {
        this.error = 'Error al buscar lugares';
        this.loading = false;
        console.error('Error:', err);
      }
    });
  }

  filtrarPorCategoria() {
    if (!this.categoriaSeleccionada) {
      this.cargarLugares();
      return;
    }

    this.loading = true;
    this.error = '';

    this.apiService.getLugaresPorCategoria(this.categoriaSeleccionada).subscribe({
      next: (data) => {
        this.lugares = data;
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

  abrirModal(lugar: Lugar) {
    this.lugarSeleccionado = lugar;
    this.modalAbierto = true;
  }

  cerrarModal() {
    this.modalAbierto = false;
    this.lugarSeleccionado = null;
  }
}