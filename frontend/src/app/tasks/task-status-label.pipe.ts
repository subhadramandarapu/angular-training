import { Pipe, PipeTransform } from '@angular/core';
import { TaskStatus } from './task.model';

@Pipe({
  name: 'taskStatusLabel',
  standalone: true
})
export class TaskStatusLabelPipe implements PipeTransform {
  transform(status: TaskStatus): string {
    switch (status) {
      case 'Not started':
        return 'To do';
      case 'In progress':
        return 'In progress';
      case 'Done':
        return 'Completed';
    }
  }
}
