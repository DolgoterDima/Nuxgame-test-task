export const TodoStatus = {
  ALL: 'All',
  COMPLETED: 'Completed',
  UNCOMPLETED: 'Uncompleted',
  FAVORITES: 'Favorites',
} as const;

export type TodoStatusType = (typeof TodoStatus)[keyof typeof TodoStatus];

export interface Todo {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
}
