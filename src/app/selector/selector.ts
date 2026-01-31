import { Component, inject, OnInit } from '@angular/core';
import { DateService } from '../shared/date.service';
import { Observable } from 'rxjs';
import moment from 'moment';
import { AsyncPipe } from '@angular/common';
import { MomentPipe } from '../shared/moment.pipe';

@Component({
  selector: 'app-selector',
  imports: [AsyncPipe, MomentPipe],
  templateUrl: './selector.html',
  styleUrl: './selector.scss',
})
export class Selector implements OnInit {
  private readonly dateService = inject(DateService);
  protected date$!: Observable<moment.Moment>;

  ngOnInit(): void {
    this.date$ = this.dateService.date$;
  }

  go(dir: number): void {
    this.dateService.changeMonth(dir);
  }
}
