import { Body, Controller, Get, Post } from '@nestjs/common';
import { AppService } from './app.service';
import { CreateTask, Task } from './task.model';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get('health')
  getHealth(): { status: string } {
    return this.appService.getHealth();
  }

  @Get('hello')
  getHello(): { message: string } {
    return this.appService.getHello();
  }

  @Get('tasks')
  getTasks(): Task[] {
    return this.appService.getTasks();
  }

  @Post('tasks')
  createTask(@Body() taskDetails: CreateTask): Task {
    return this.appService.createTask(taskDetails);
  }
}
