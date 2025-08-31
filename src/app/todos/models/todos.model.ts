export interface Todo {
  addedDate: string;
  id: string;
  order: number;
  title: string;
}

export interface Data {
  todoId: string;
  title: string;
}

export type FilterType = 'all' | 'active' | 'completed';

export interface DomainTodo extends Todo {
  filter: FilterType;
}

export interface FilterData {
  todoId: string;
  filter: FilterType;
}
