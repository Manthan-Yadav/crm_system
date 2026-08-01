export type Role = 'Admin' | 'Team Leader' | 'Staff' | 'Client' | 'User';

export interface User {
  id: string;
  fullName: string;
  email: string;
  phoneNumber: string;
  avatarUrl?: string;
  role: Role;
  department?: string;
  status: 'Active' | 'Inactive' | 'Pending';
  lastLogin?: string;
  createdAt: string;
  twoFactorEnabled?: boolean;
}

export interface LoginActivity {
  id: string;
  device: string;
  browser: string;
  ipAddress: string;
  location: string;
  timestamp: string;
  status: 'Success' | 'Failed';
}

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  title: string;
  message?: string;
  duration?: number;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  otpEmail: string | null;
  otpCode?: string | null;
}

export interface UIState {
  sidebarOpen: boolean;
  toasts: ToastMessage[];
  activeTab: string;
}
