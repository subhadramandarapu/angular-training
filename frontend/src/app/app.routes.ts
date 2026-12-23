import { Routes } from '@angular/router';
import { TaskListComponent } from './tasks/task-list/task-list.component';
import { TaskFormPageComponent } from './tasks/task-form-page/task-form-page.component';

export const routes: Routes = [
  { path: '', redirectTo: 'tasks/new', pathMatch: 'full' },
  { path: 'tasks/new', component: TaskFormPageComponent },
  { path: 'tasks', component: TaskListComponent },
  {
    path: 'tasks/:id',
    loadComponent: () =>
      import('./tasks/task-detail/task-detail.component').then((module) => module.TaskDetailComponent)
  },
  { path: '**', redirectTo: 'tasks/new' }
];
