import { Component, model } from '@angular/core';
import { Logement } from '../../models/logement.model';
import { logements } from '../../data/logements.mock';

@Component({
  imports: [],
  selector: 'app-logement-card',
  styleUrl: './logement-card.css',
  templateUrl: './logement-card.html',
})
export class LogementCard {
  protected readonly logement: Logement = 
    logements[0];
}
