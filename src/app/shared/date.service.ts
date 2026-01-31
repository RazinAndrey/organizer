import { Injectable } from '@angular/core';
import moment from 'moment';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class DateService {
  private dateSubject: BehaviorSubject<moment.Moment> = new BehaviorSubject(moment());
  public date$: Observable<moment.Moment> = this.dateSubject.asObservable();

  public changeMonth(dir: number): void {
    const value = this.dateSubject.value.add(dir, 'month');
    this.dateSubject.next(value);
  }
}
