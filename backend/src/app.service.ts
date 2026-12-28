import { Injectable } from '@nestjs/common';
import { CreateTask, Task } from './task.model';

@Injectable()
export class AppService {
  private readonly tasks: Task[] = [
    {
      id: 1,
      title: 'review angular components',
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

  getHealth(): { status: string } {
    return { status: 'ok' };
  }

  getHello(): { message: string } {
    return { message: 'Hello from NestJS!' };
  }

  getTasks(): Task[] {
    return this.tasks;
  }

  createTask(taskDetails: CreateTask): Task {
    const task: Task = {
      id: this.nextTaskId,
      ...taskDetails
    };

    this.tasks.push(task);
    this.nextTaskId++;
    return task;
  }
}
