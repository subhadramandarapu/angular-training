import { Injectable } from '@angular/core';
import { Task, TaskStatus } from '../task.model';

@Injectable()
export class TaskSummaryService {
  countByStatus(tasks: Task[], status: TaskStatus): number {
    return tasks.filter((task) => task.status === status).length;
  }
}
