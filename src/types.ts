export type Category = 'work' | 'personal' | 'other';
export type Priority = 'high' | 'medium' | 'low';
export type Role = 'admin' | 'user' | 'viewer';

export interface User {
  uid: string;
  email: string;
  role: Role;
  displayName?: string;
}

export interface Task {
  id: string;
  title: string;
  completed: boolean;
  category: Category;
  dueDate: string;
  priority: Priority;
  createdBy: string;
  createdAt: number;
  sharedWith: {
    [userId: string]: 'view' | 'edit';
  };
}

export interface SharePermission {
  userId: string;
  email: string;
  permission: 'view' | 'edit';
}