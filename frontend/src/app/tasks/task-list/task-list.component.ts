import { Component } from '@angular/core';
import { Task, TaskStatus } from '../task.model';
import { TaskCardComponent } from '../task-card/task-card.component';
import { TaskFormComponent } from '../task-form/task-form.component';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [TaskCardComponent, TaskFormComponent],
  templateUrl: './task-list.component.html',
  styleUrls: ['./task-list.component.scss']
})
export class TaskListComponent {
  tasks: Task[] = [
    {
      id: 1,
      title: 'Review Angular components',
      description: 'Read through the standalone component examples.',
      status: 'In progress'
    },
    {
      id: 2,
      title: 'Prepare training notes',
      description: 'Write down questions for the next team session.',
      status: 'Not started'
    },
    {
      id: 3,
      title: 'Practise data binding',
      description: 'Try interpolation and property binding in a component.',
      status: 'Done'
    }
  ];

  private nextTaskId = 4;

  addTask(taskDetails: Omit<Task, 'id'>): void {
    const newTask: Task = {
      id: this.nextTaskId,
      ...taskDetails
    };

    this.tasks.push(newTask);
    this.nextTaskId++;
  }
}
