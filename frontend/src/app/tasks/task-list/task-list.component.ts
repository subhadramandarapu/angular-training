import { Component } from '@angular/core';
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
export class TaskListComponent {
  constructor(
    public readonly taskService: TaskService,
    public readonly taskSummaryService: TaskSummaryService
  ) {}

  updateTaskStatus(taskId: number, status: TaskStatus): void {
    this.taskService.updateTaskStatus(taskId, status);
  }
}
