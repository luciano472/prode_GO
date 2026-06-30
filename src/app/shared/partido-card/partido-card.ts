import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-partido-card',
  standalone: true,
  templateUrl: './partido-card.html',
  styleUrl: './partido-card.css',
})
export class PartidoCard {
  @Input() homeClub: string = 'Club A';
  @Input() awayClub: string = 'Club B';
  @Input() time: string = '18:00';

  @Output() outcome = new EventEmitter<'home' | 'draw' | 'away'>();

  select(choice: 'home' | 'draw' | 'away') {
    this.outcome.emit(choice);
  }
}
