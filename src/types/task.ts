export type ColumnType = 'todo' | 'inprogress' | 'done';

export interface Task {
  id: string;
  title: string;
  description: string;
  dueDate: string;
  column: ColumnType;
  createdAt: string;
}

export interface Column {
  id: ColumnType;
  title: string;
  color: string;
}