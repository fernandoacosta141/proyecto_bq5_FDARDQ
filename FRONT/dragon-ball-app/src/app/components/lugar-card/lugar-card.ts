import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Lugar } from '../../models/lugar.model';

@Component({
  selector: 'app-lugar-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './lugar-card.html',
  styleUrl: './lugar-card.css'
})
export class LugarCard {
  @Input() lugar!: Lugar;
  @Input() imageUrl!: string;
  @Output() verMas = new EventEmitter<Lugar>();

  onVerMas() {
    this.verMas.emit(this.lugar);
  }
}
