import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Selector } from './selector/selector';
import { Calendar } from './calendar/calendar';
import { Organizer } from './organizer/organizer';

@Component({
  selector: 'app-root',
  imports: [Selector, Calendar, Organizer],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('organizer');
}
