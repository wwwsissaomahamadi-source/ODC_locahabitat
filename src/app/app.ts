import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LogementCard } from './components/logement-card/logement-card';
import { Header } from './components/header/header';
@Component({
  imports: [RouterOutlet, LogementCard, Header],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {}
