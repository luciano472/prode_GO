import { Injectable } from '@angular/core';
import { Partido } from '../models/partido';

@Injectable({ providedIn: 'root' })
export class PartidosService {
  // Default API endpoint (can be replaced later)
  private apiUrl = 'https://api.example.com/football/matches';

  async obtenerPartidos(): Promise<Partido[]> {
    try {
      const res = await fetch(this.apiUrl);
      if (!res.ok) throw new Error('API no disponible');
      const data = await res.json();
      // Try to map common shapes to our Partido model
      if (Array.isArray(data)) {
        return data.map((d: any) => ({
          id: d.id || d.match_id || undefined,
          homeClub: d.home || d.homeTeam || d.home_name || 'Local',
          awayClub: d.away || d.awayTeam || d.away_name || 'Visitante',
          time: d.time || d.kickoff || d.date || 'Hora'
        }));
      }
      return this.mockPartidos();
    } catch (e) {
      return this.mockPartidos();
    }
  }

  // Fallback mock data so the UI works offline
  private mockPartidos(): Partido[] {
    return [
      { id: '1', homeClub: 'River Plate', awayClub: 'Boca Juniors', time: '18:00' },
      { id: '2', homeClub: 'Independiente', awayClub: 'Racing', time: '20:30' },
      { id: '3', homeClub: 'San Lorenzo', awayClub: 'Vélez', time: '16:15' }
    ];
  }
}
