import { Component, inject, OnInit } from '@angular/core';
import moment from 'moment';
import { DateService } from '../shared/date.service';
import { MomentPipe } from '../shared/moment.pipe';

interface Day {
  value: moment.Moment;
  active: boolean; // день сегодня
  disabled: boolean; // день, который не входит в текущий месяц
  selected: boolean; // день, который мы нажали
}

interface Week {
  days: Day[];
}

@Component({
  selector: 'app-calendar',
  imports: [MomentPipe],
  templateUrl: './calendar.html',
  styleUrl: './calendar.scss',
})
export class Calendar implements OnInit {
  private readonly dateService = inject(DateService);

  calendar!: Week[];

  ngOnInit(): void {
    // здесь как референс мы передаем ссылку => нужно её "забайдить"
    this.dateService.date$.subscribe(this.generate.bind(this));
  }

  // генерация дней недели
  generate(now: moment.Moment): void {
    // now - текущий выбранный месяц

    // clone - чтоб у момента не было мутаций
    // startOf - нужен, чтоб момент переключился на начало месяца, недели (endOf наоброт)

    // границы для недели
    const startDay = now.clone().startOf('month').startOf('isoWeek');
    const endDay = now.clone().endOf('month').startOf('isoWeek');

    // переменная, чтоб трекать цикл
    const date = startDay.clone().subtract(1, 'day'); // subtract вычитает 1 день

    const calendar = [];

    // итерация по дням
    while (date.isBefore(endDay, 'day')) {
      calendar.push({
        days: Array(7)
          .fill(0) // заполняем массив 0
          .map(() => {
            // сначала делаем мутацию (добавляем 1 день), а после clone, чтоб в value сохранился клонированный объект
            const value = date.add(1, 'day').clone();

            // находим текущею дату
            const active = moment().isSame(value, 'date');

            // если текцщий месяц не совпадает со значением value, то disabled
            const disabled = !now.isSame(value, 'month');
            const selected = now.isSame(value, 'date');

            return {
              value,
              active,
              disabled,
              selected,
            };
          }),
      });
    }

    this.calendar = calendar;
  }

  selectDay(day: moment.Moment): void {
    this.dateService.changeDate(day);
  }
}
