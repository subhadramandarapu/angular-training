import { Directive, HostBinding, Input } from '@angular/core';
import { TaskStatus } from './task.model';

@Directive({
  selector: '[appTaskStatusHighlight]',
  standalone: true
})
export class TaskStatusHighlightDirective {
  @HostBinding('style.backgroundColor') backgroundColor = 'transparent';
  @HostBinding('style.borderLeft') borderLeft = '4px solid transparent';
  @HostBinding('style.padding') padding = '0.5rem';

  @Input()
  set appTaskStatusHighlight(status: TaskStatus) {
    switch (status) {
      case 'Not started':
        this.backgroundColor = '#fff8e1';
        this.borderLeft = '4px solid #f9a825';
        break;
      case 'In progress':
        this.backgroundColor = '#e3f2fd';
        this.borderLeft = '4px solid #1976d2';
        break;
      case 'Done':
        this.backgroundColor = '#e8f5e9';
        this.borderLeft = '4px solid #388e3c';
        break;
    }
  }
}
