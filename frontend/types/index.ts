// frontend/types/index.ts
// TypeScript type definitions

export interface User {
  id: string;
  email: string;
  name: string;
  createdAt: string; // ISO date string
  updatedAt: string; // ISO date string
}

export interface Task {
  id: string;
  userId: string;
  title: string;
  description: string;
  completed: boolean;
  dueDate?: string; // ISO date string
  priority: 'low' | 'medium' | 'high';
  createdAt: string; // ISO date string
  updatedAt: string; // ISO date string
}

export type FilterOption = 'all' | 'pending' | 'completed';

export type SortOption = 'date-created-asc' | 'date-created-desc' | 'due-date-asc' | 'due-date-desc' | 'priority';

export interface TaskFormState {
  title: string;
  description: string;
  dueDate: string;
  priority: 'low' | 'medium' | 'high';
}

export interface TaskListState {
  tasks: Task[];
  filteredTasks: Task[];
  filter: FilterOption;
  sort: SortOption;
  loading: boolean;
  error: string | null;
}

export interface ApiResponse<T = any> {
  data?: T;
  error?: string;
  success: boolean;
}

export interface AuthState {
  user: User | null;
  isLoggedIn: boolean;
  loading: boolean;
}