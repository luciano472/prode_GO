import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PartidosService } from '../../services/partidos.service';
import { Partido } from '../../models/partido';
import { PartidoCard } from '../../shared/partido-card/partido-card';

@Component({
  selector: 'app-pronosticos',
  standalone: true,
  imports: [CommonModule, PartidoCard],
  templateUrl: './pronosticos.html',
  styleUrl: './pronosticos.css',
})
export class Pronosticos implements OnInit {
  matches: Partido[] = [];

  constructor(private partidosService: PartidosService) {}

  async ngOnInit() {
    this.matches = await this.partidosService.obtenerPartidos();
  }

  onOutcome(choice: 'home' | 'draw' | 'away', match: Partido) {
    // For now just log selection; later we can store predictions
    console.log('Pronóstico:', choice, 'para', match);
    alert(`Pronóstico: ${choice} — ${match.homeClub} vs ${match.awayClub}`);
  }
}
