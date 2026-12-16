import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { Task, TaskStatus } from '../task.model';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [
    FormsModule,
    MatButtonModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule
  ],
  templateUrl: './task-form.component.html',
  styleUrls: ['./task-form.component.scss']
})
export class TaskFormComponent {
  @Output() taskAdded = new EventEmitter<Omit<Task, 'id'>>();

  title = '';
  description = '';
  status: TaskStatus = 'Not started';

  addTask(): void {
    const trimmedTitle = this.title.trim();
    if (!trimmedTitle) {
      return;
    }

    this.taskAdded.emit({
      title: trimmedTitle,
      description: this.description.trim(),
      status: this.status
    });

    this.title = '';
    this.description = '';
    this.status = 'Not started';
  }
}
