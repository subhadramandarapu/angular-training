import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Task } from '../task.model';
import { TaskService } from '../task.service';
import { TaskFormComponent } from '../task-form/task-form.component';

@Component({
  selector: 'app-task-form-page',
  standalone: true,
  imports: [TaskFormComponent],
  templateUrl: './task-form-page.component.html',
  styleUrls: ['./task-form-page.component.scss']
})
export class TaskFormPageComponent {
  saveError = '';

  constructor(
    private readonly taskService: TaskService,
    private readonly router: Router
  ) {}

  addTask(taskDetails: Omit<Task, 'id'>): void {
    this.saveError = '';
    this.taskService.createTask(taskDetails).subscribe({
      next: (task) => {
        this.taskService.addTask(task);
        void this.router.navigateByUrl('/tasks');
      },
      error: () => {
        this.saveError = 'Could not save the task. Make sure the backend is running and try again.';
      }
    });
  }
}
