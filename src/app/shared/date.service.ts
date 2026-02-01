import { Injectable } from '@angular/core';
import moment from 'moment';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class DateService {
  // moment() - текущая дат

  private dateSubject: BehaviorSubject<moment.Moment> = new BehaviorSubject(moment());
  public date$: Observable<moment.Moment> = this.dateSubject.asObservable();

  public changeMonth(dir: number): void {
    const value = this.dateSubject.value.add(dir, 'month');
    this.dateSubject.next(value);
  }

  public changeDate(date: moment.Moment) {
    const value = this.dateSubject.value.set({
      date: date.date(),
      month: date.month(),
    });

    this.dateSubject.next(value);
  }
}
