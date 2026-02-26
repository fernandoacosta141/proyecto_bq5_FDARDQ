import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Personaje } from '../../models/personaje.model';

@Component({
  selector: 'app-personaje-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './personaje-card.html',
  styleUrl: './personaje-card.css'
})
export class PersonajeCard {
  @Input() personaje!: Personaje;
  @Input() imageUrl!: string;
  @Output() verMas = new EventEmitter<Personaje>();

  onVerMas() {
    this.verMas.emit(this.personaje);
  }
}