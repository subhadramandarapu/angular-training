import { Component, EventEmitter, Input, Output } from '@angular/core';
import { TitleCasePipe } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { Task, TaskStatus } from '../task.model';
import { TaskStatusLabelPipe } from '../task-status-label.pipe';

@Component({
  selector: 'app-task-card',
  standalone: true,
  imports: [MatButtonModule, MatCardModule, TitleCasePipe, TaskStatusLabelPipe],
  templateUrl: './task-card.component.html',
  styleUrls: ['./task-card.component.scss']
})
export class TaskCardComponent {
  @Input() task!: Task;
  @Output() statusChanged = new EventEmitter<TaskStatus>();

  changeStatus(): void {
    switch (this.task.status) {
      case 'Not started':
        this.statusChanged.emit('In progress');
        break;
      case 'In progress':
        this.statusChanged.emit('Done');
        break;
      case 'Done':
        this.statusChanged.emit('Not started');
        break;
    }
  }
}
