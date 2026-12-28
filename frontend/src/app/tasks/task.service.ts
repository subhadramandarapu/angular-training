import { HttpClient } from '@angular/common/http';
import { Injectable, signal } from '@angular/core';
import { Observable } from 'rxjs';
import { Task, TaskStatus } from './task.model';

@Injectable({
  providedIn: 'root'
})
export class TaskService {
  readonly tasks = signal<Task[]>([]);

  constructor(private readonly http: HttpClient) {}

  getTasks(): Observable<Task[]> {
    return this.http.get<Task[]>('/api/tasks');
  }

  createTask(taskDetails: Omit<Task, 'id'>): Observable<Task> {
    return this.http.post<Task>('/api/tasks', taskDetails);
  }

  setTasks(tasks: Task[]): void {
    this.tasks.set(tasks);
  }

  addTask(task: Task): void {
    this.tasks.update((tasks) => [...tasks, task]);
  }

  updateTaskStatus(taskId: number, status: TaskStatus): void {
    this.tasks.update((tasks) =>
      tasks.map((task) => task.id === taskId ? { ...task, status } : task)
    );
  }
}
