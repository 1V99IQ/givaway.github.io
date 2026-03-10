export interface FormData {
  name: string;
  phone: string;
  email: string;
  password: string;
}

export interface User extends FormData {
  id: string;
  timestamp: number;
}

export type Role = "owner" | "admin" | "reviewer";

export interface AdminAccount {
  id: string;
  username: string;
  password: string;
  role: Role;
  createdAt: number;
}

export interface DeletedUserRecord {
  id: string;
  user: User;
  reason: string;
  deletedBy: string; // Username of admin
  deletedAt: number;
}

export interface CurrentAdmin {
  username: string;
  role: Role;
}

export type AppView = 
  | "registration" 
  | "admin-login" 
  | "admin-panel" 
  | "suspicious-activity" 
  | "review-page";