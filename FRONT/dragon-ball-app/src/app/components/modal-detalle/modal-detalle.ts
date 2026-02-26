import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-modal-detalle',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './modal-detalle.html',
  styleUrl: './modal-detalle.css'
})
export class ModalDetalle {
  @Input() tipo!: 'personaje' | 'lugar';
  @Input() item: any;
  @Input() imageUrl!: string;
  @Output() cerrar = new EventEmitter<void>();

  onCerrar() {
    this.cerrar.emit();
  }

  onClickFondo(event: MouseEvent) {
    if ((event.target as HTMLElement).classList.contains('modal-overlay')) {
      this.onCerrar();
    }
  }
}