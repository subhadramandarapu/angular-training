export type TaskStatus = 'Not started' | 'In progress' | 'Done';

export interface Task {
  id: number;
  title: string;
  description: string;
  status: TaskStatus;
}

export type CreateTask = Omit<Task, 'id'>;
