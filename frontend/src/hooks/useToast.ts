import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from '../redux/store';
import { addToast, removeToast } from '../redux/uiSlice';
import { ToastMessage } from '../types';

export const useToast = () => {
  const dispatch = useDispatch<AppDispatch>();
  const toasts = useSelector((state: RootState) => state.ui.toasts);

  const notify = (
    title: string,
    message?: string,
    type: 'success' | 'error' | 'warning' | 'info' = 'info',
    duration = 500
  ) => {
    dispatch(addToast({ title, message, type, duration }));
  };

  const dismiss = (id: string) => {
    dispatch(removeToast(id));
  };

  return {
    toasts,
    notify,
    dismiss,
    success: (title: string, msg?: string) => notify(title, msg, 'success'),
    error: (title: string, msg?: string) => notify(title, msg, 'error'),
    warning: (title: string, msg?: string) => notify(title, msg, 'warning'),
    info: (title: string, msg?: string) => notify(title, msg, 'info'),
  };
};

export const useAuth = () => {
  const dispatch = useDispatch<AppDispatch>();
  const auth = useSelector((state: RootState) => state.auth);

  return {
    ...auth,
    dispatch,
  };
};
