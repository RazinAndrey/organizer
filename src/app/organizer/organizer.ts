import { Component, DestroyRef, inject, signal } from '@angular/core';
import { DateService } from '../shared/date.service';
import { finalize, Observable, switchMap } from 'rxjs';
import { AsyncPipe } from '@angular/common';
import { MomentPipe } from '../shared/moment.pipe';
import {
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Task, TasksService } from '../shared/tasks.service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import moment from 'moment';

@Component({
  selector: 'app-organizer',
  imports: [MomentPipe, FormsModule, ReactiveFormsModule],
  templateUrl: './organizer.html',
  styleUrl: './organizer.scss',
})
export class Organizer {
  private readonly dateService = inject(DateService);
  private readonly tasksService = inject(TasksService);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly date = signal<moment.Moment>(moment());
  protected readonly tasks = signal<Task[]>([]);
  form!: FormGroup;

  ngOnInit(): void {
    this.dateService.date$
      .pipe(
        switchMap((value) => this.tasksService.load(value)),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((tasks: Task[]) => {
        this.tasks.set(tasks);
      });

    this.form = new FormGroup({
      title: new FormControl('', Validators.required),
    });
  }

  sumbit(): void {
    const { title } = this.form.value;

    const task: Task = {
      title,
      date: this.date().format('DD-MM-YYYY'),
    };

    this.tasksService
      .create(task)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (task) => {
          console.log(task);
          this.form.reset();
        },
        error: (err) => {
          console.error(err);
        },
      });
  }

  removeTask(task: Task): void {}
}
