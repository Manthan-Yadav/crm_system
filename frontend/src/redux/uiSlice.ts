import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { ToastMessage, UIState } from '../types';

const savedLang = (typeof window !== 'undefined' && localStorage.getItem('app_language')) || 'en';
const savedTimezone = (typeof window !== 'undefined' && localStorage.getItem('app_timezone')) || 'America/New_York';

const initialState: UIState & {
  theme: 'dark' | 'dim' | 'blackout';
  notificationsEnabled: boolean;
  twoFactorPromptOpen: boolean;
  language: 'en' | 'es' | 'fr' | 'de' | 'hi';
  timezone: string;
} = {
  sidebarOpen: true,
  toasts: [
    {
      id: 'welcome-toast',
      type: 'success',
      title: 'Enterprise CRM Initialized',
      message: 'System running on secure Apex Auth engine v4.2.',
      duration: 4000,
    }
  ],
  activeTab: 'general',
  theme: 'blackout',
  notificationsEnabled: true,
  twoFactorPromptOpen: false,
  language: (savedLang as any) || 'en',
  timezone: savedTimezone,
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleSidebar: (state) => {
      state.sidebarOpen = !state.sidebarOpen;
    },
    setSidebarOpen: (state, action: PayloadAction<boolean>) => {
      state.sidebarOpen = action.payload;
    },
    addToast: (state, action: PayloadAction<Omit<ToastMessage, 'id'>>) => {
      const id = `toast_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`;
      state.toasts.push({ id, ...action.payload });
    },
    removeToast: (state, action: PayloadAction<string>) => {
      state.toasts = state.toasts.filter((t) => t.id !== action.payload);
    },
    clearToasts: (state) => {
      state.toasts = [];
    },
    setTheme: (state, action: PayloadAction<'dark' | 'dim' | 'blackout'>) => {
      state.theme = action.payload;
    },
    setLanguage: (state, action: PayloadAction<'en' | 'es' | 'fr' | 'de' | 'hi'>) => {
      state.language = action.payload;
      if (typeof window !== 'undefined') {
        localStorage.setItem('app_language', action.payload);
      }
    },
    setTimezone: (state, action: PayloadAction<string>) => {
      state.timezone = action.payload;
      if (typeof window !== 'undefined') {
        localStorage.setItem('app_timezone', action.payload);
      }
    },
    toggleNotifications: (state) => {
      state.notificationsEnabled = !state.notificationsEnabled;
    },
    setActiveTab: (state, action: PayloadAction<string>) => {
      state.activeTab = action.payload;
    },
  },
});

export const {
  toggleSidebar,
  setSidebarOpen,
  addToast,
  removeToast,
  clearToasts,
  setTheme,
  setLanguage,
  setTimezone,
  toggleNotifications,
  setActiveTab,
} = uiSlice.actions;

export default uiSlice.reducer;
