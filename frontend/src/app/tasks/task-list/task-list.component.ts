import { Component, OnInit } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { TaskStatus } from '../task.model';
import { TaskService } from '../task.service';
import { TaskSummaryService } from './task-summary.service';
import { TaskCardComponent } from '../task-card/task-card.component';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [NgFor, NgIf, TaskCardComponent],
  providers: [TaskSummaryService],
  templateUrl: './task-list.component.html',
  styleUrls: ['./task-list.component.scss']
})
export class TaskListComponent implements OnInit {
  isLoading = true;
  loadError = '';

  constructor(
    public readonly taskService: TaskService,
    public readonly taskSummaryService: TaskSummaryService
  ) {}

  ngOnInit(): void {
    this.taskService.getTasks().subscribe({
      next: (tasks) => {
        this.taskService.setTasks(tasks);
        this.isLoading = false;
      },
      error: () => {
        this.loadError = 'Could not load tasks. Make sure the backend is running.';
        this.isLoading = false;
      }
    });
  }

  updateTaskStatus(taskId: number, status: TaskStatus): void {
    this.taskService.updateTaskStatus(taskId, status);
  }
}
