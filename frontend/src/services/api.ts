import axios from 'axios';
import { User, LoginActivity, Role } from '../types';

// Create base Axios instance
export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

// Demo accounts for quick testing
export const DEMO_USERS: Record<string, User> = {
  admin: {
    id: 'usr_admin_001',
    fullName: 'Alexander Wright',
    email: 'alexander.wright@apex.corp',
    phoneNumber: '5550192834',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    role: 'Admin',
    department: 'Executive Operations',
    status: 'Active',
    lastLogin: '2026-07-23 03:25 PM from 192.168.1.45 (New York, USA)',
    createdAt: '2024-01-15',
    twoFactorEnabled: true,
  },
  team_leader: {
    id: 'usr_lead_002',
    fullName: 'Elena Rostova',
    email: 'elena.rostova@apex.corp',
    phoneNumber: '5550183746',
    avatarUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80',
    role: 'Team Leader',
    department: 'Enterprise Sales',
    status: 'Active',
    lastLogin: '2026-07-23 02:10 PM from 10.0.4.12 (Chicago, USA)',
    createdAt: '2024-03-20',
    twoFactorEnabled: true,
  },
  staff: {
    id: 'usr_staff_003',
    fullName: 'David Chen',
    email: 'david.chen@apex.corp',
    phoneNumber: '5550129847',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    role: 'Staff',
    department: 'Customer Success',
    status: 'Active',
    lastLogin: '2026-07-22 11:45 AM from 172.16.0.88 (San Francisco, USA)',
    createdAt: '2024-06-10',
    twoFactorEnabled: false,
  },
  client: {
    id: 'usr_client_004',
    fullName: 'Sophia Martinez',
    email: 'sophia@acme.com',
    phoneNumber: '5550162394',
    avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
    role: 'Client',
    department: 'Acme Global Account',
    status: 'Active',
    lastLogin: '2026-07-21 09:15 AM from 203.0.113.195 (London, UK)',
    createdAt: '2024-09-01',
    twoFactorEnabled: true,
  },
};

export const MOCK_LOGIN_ACTIVITIES: LoginActivity[] = [
  {
    id: 'act_101',
    device: 'MacBook Pro 16" (M3 Max)',
    browser: 'Chrome 126.0 (macOS)',
    ipAddress: '192.168.1.45',
    location: 'New York, NY, USA',
    timestamp: '2026-07-23 15:25:10',
    status: 'Success',
  },
  {
    id: 'act_102',
    device: 'iPhone 15 Pro Max',
    browser: 'Safari Mobile 17.4',
    ipAddress: '172.56.21.90',
    location: 'Brooklyn, NY, USA',
    timestamp: '2026-07-22 08:12:44',
    status: 'Success',
  },
  {
    id: 'act_103',
    device: 'Dell XPS 15',
    browser: 'Firefox 125.0 (Windows 11)',
    ipAddress: '45.33.19.120',
    location: 'Boston, MA, USA',
    timestamp: '2026-07-20 22:04:19',
    status: 'Failed',
  },
  {
    id: 'act_104',
    device: 'iPad Pro 12.9"',
    browser: 'Safari 17.4 (iPadOS)',
    ipAddress: '192.168.1.45',
    location: 'New York, NY, USA',
    timestamp: '2026-07-18 14:30:05',
    status: 'Success',
  },
  {
    id: 'act_105',
    device: 'ThinkPad X1 Carbon',
    browser: 'Edge 124.0 (Linux)',
    ipAddress: '88.198.40.11',
    location: 'Frankfurt, Germany',
    timestamp: '2026-07-15 10:02:55',
    status: 'Success',
  },
];

// Helper to simulate API responses with realistic latency when needed
const delay = (ms = 600) => new Promise((resolve) => setTimeout(resolve, ms));

export const mapBackendUserToFrontendUser = (backendUser: any): User => {
  const roleMap: Record<string, Role> = {
    admin: 'Admin',
    team_leader: 'Team Leader',
    staff: 'Staff',
    user: 'User',
    client: 'Client',
  };

  return {
    id: backendUser?._id || backendUser?.id || `usr_${Date.now()}`,
    fullName: backendUser?.fullName || 'User',
    email: backendUser?.email || '',
    phoneNumber: backendUser?.phoneNo || backendUser?.phoneNumber || '',
    avatarUrl: backendUser?.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    role: roleMap[backendUser?.role?.toLowerCase()] || (backendUser?.role ? (backendUser.role.charAt(0).toUpperCase() + backendUser.role.slice(1)) : 'User') as Role,
    department: backendUser?.department || 'General Operations',
    status: (backendUser?.status ? backendUser.status.charAt(0).toUpperCase() + backendUser.status.slice(1) : 'Active') as 'Active' | 'Inactive' | 'Pending',
    lastLogin: backendUser?.lastLogin || 'Just now',
    createdAt: backendUser?.createdAt ? new Date(backendUser.createdAt).toISOString().split('T')[0] : new Date().toISOString().split('T')[0],
    twoFactorEnabled: false,
  };
};

export const authApi = {
  getMe: async () => {
    try {
      const response = await apiClient.get('/user/get-user');
      const rawUser = response.data.user;
      const user = mapBackendUserToFrontendUser(rawUser);
      return {
        data: {
          success: true,
          token: 'session_cookie',
          user,
        },
      };
    } catch (err: any) {
      const errorMessage = err.response?.data?.message || err.message || 'Session expired.';
      throw new Error(errorMessage);
    }
  },

  login: async (credentials: { email: string; password?: string; roleKey?: string }) => {
    try {
      const response = await apiClient.post('/auth/login', {
        email: credentials.email,
        password: credentials.password,
      });
      const rawUser = response.data.user;
      const user = mapBackendUserToFrontendUser(rawUser);
      return {
        data: {
          success: true,
          token: 'session_cookie',
          user,
          message: response.data.message || 'Authentication successful. Welcome back!',
        },
      };
    } catch (err: any) {
      const errorMessage = err.response?.data?.message || err.message || 'Authentication failed.';
      throw new Error(errorMessage);
    }
  },

  register: async (data: { fullName: string; email: string; phoneNumber: string; password?: string }) => {
    try {
      const response = await apiClient.post('/auth/register', {
        fullName: data.fullName,
        email: data.email,
        phoneNo: data.phoneNumber,
        password: data.password,
      });
      const rawUser = response.data.user;
      const user = mapBackendUserToFrontendUser(rawUser);
      return {
        data: {
          success: true,
          token: 'session_cookie',
          user,
          message: response.data.message || 'Account created successfully!',
        },
      };
    } catch (err: any) {
      const errorMessage = err.response?.data?.message || err.message || 'Registration failed.';
      throw new Error(errorMessage);
    }
  },

  forgotPassword: async (email: string) => {
    try {
      const response = await apiClient.post('/auth/forget-password', { email });
      return {
        data: {
          success: true,
          message: response.data.message || `Password reset instructions sent to ${email}.`,
          otpEmail: email,
        },
      };
    } catch (err: any) {
      const errorMessage = err.response?.data?.message || err.message || 'Request failed.';
      throw new Error(errorMessage);
    }
  },

  verifyOtp: async (otp: string, email: string) => {
    try {
      const response = await apiClient.post('/auth/verify-otp', { email, otp });
      return {
        data: {
          success: true,
          message: response.data.message || 'OTP verified successfully. Proceed to reset password.',
        },
      };
    } catch (err: any) {
      const errorMessage = err.response?.data?.message || err.message || 'Invalid or expired OTP code.';
      throw new Error(errorMessage);
    }
  },

  resetPassword: async (password: string, email?: string, otp?: string) => {
    try {
      const response = await apiClient.post('/auth/reset-password', {
        email,
        otp,
        newPassword: password,
      });
      return {
        data: {
          success: true,
          message: response.data.message || 'Password reset successfully. You can now login with your new credentials.',
        },
      };
    } catch (err: any) {
      const errorMessage = err.response?.data?.message || err.message || 'Could not reset password.';
      throw new Error(errorMessage);
    }
  },

  updateProfile: async (updatedData: Partial<User>) => {
    try {
      const response = await apiClient.patch('/user/update-user', {
        fullName: updatedData.fullName,
        phoneNo: updatedData.phoneNumber,
        department: updatedData.department,
        avatarUrl: updatedData.avatarUrl,
      });
      const rawUser = response.data.user;
      const normalizedUser = rawUser ? mapBackendUserToFrontendUser(rawUser) : updatedData;
      return {
        data: {
          success: true,
          user: normalizedUser,
          message: response.data.message || 'Profile details updated successfully.',
        },
      };
    } catch (err: any) {
      const errorMessage = err.response?.data?.message || err.message || 'Failed to update profile.';
      throw new Error(errorMessage);
    }
  },

  updatePassword: async (passwords: { oldPassword?: string; newPassword?: string }) => {
    try {
      const response = await apiClient.patch('/user/update-password', {
        oldPassword: passwords.oldPassword,
        newPassword: passwords.newPassword,
      });
      return {
        data: {
          success: true,
          message: response.data.message || 'Password updated successfully.',
        },
      };
    } catch (err: any) {
      const errorMessage = err.response?.data?.message || err.message || 'Failed to update password.';
      throw new Error(errorMessage);
    }
  },

  getAllUsers: async (): Promise<User[]> => {
    try {
      const response = await apiClient.get('/user/all-users');
      const rawUsers = response.data.users || [];
      return rawUsers.map(mapBackendUserToFrontendUser);
    } catch (err: any) {
      console.error('Failed to fetch all users:', err);
      return [];
    }
  },
};

export const mockAuthApi = authApi;
