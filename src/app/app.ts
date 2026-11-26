import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LogementCard } from './components/logement-card/logement-card';

@Component({
  imports: [RouterOutlet, LogementCard],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly nomApp = 'LocaHabitat';
  protected readonly slogan = 'Trouvez votre logement au burkina Faso';
  //protected readonly title = signal('locahabitat');
}
