import { Role } from '../types';

export const getRoleBadgeColor = (role: Role) => {
  switch (role) {
    case 'Admin':
      return {
        bg: 'bg-purple-950/60',
        text: 'text-purple-300',
        border: 'border-purple-800/40',
        dot: 'bg-purple-400',
      };
    case 'Team Leader':
      return {
        bg: 'bg-blue-950/60',
        text: 'text-blue-300',
        border: 'border-blue-800/40',
        dot: 'bg-blue-400',
      };
    case 'Staff':
      return {
        bg: 'bg-emerald-950/60',
        text: 'text-emerald-300',
        border: 'border-emerald-800/40',
        dot: 'bg-emerald-400',
      };
    case 'Client':
      return {
        bg: 'bg-amber-950/60',
        text: 'text-amber-300',
        border: 'border-amber-800/40',
        dot: 'bg-amber-400',
      };
    default:
      return {
        bg: 'bg-zinc-800/60',
        text: 'text-zinc-300',
        border: 'border-zinc-700/40',
        dot: 'bg-zinc-400',
      };
  }
};

export const getInitials = (name?: string): string => {
  if (!name) return 'U';
  const parts = name.trim().split(' ');
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }
  return parts[0].substring(0, 2).toUpperCase();
};

export const formatPhoneNumber = (phone: string): string => {
  const cleaned = ('' + phone).replace(/\D/g, '');
  const match = cleaned.match(/^(\d{3})(\d{3})(\d{4})$/);
  if (match) {
    return `+1 (${match[1]}) ${match[2]}-${match[3]}`;
  }
  return phone;
};

export const calculatePasswordStrength = (password: string): { score: number; label: string; color: string } => {
  if (!password) return { score: 0, label: 'Empty', color: 'bg-zinc-700' };
  
  let score = 0;
  if (password.length >= 8) score++;
  if (password.length >= 12) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;

  if (score <= 1) return { score: 1, label: 'Weak', color: 'bg-red-500' };
  if (score <= 3) return { score: 2, label: 'Fair', color: 'bg-yellow-500' };
  if (score === 4) return { score: 3, label: 'Good', color: 'bg-blue-500' };
  return { score: 4, label: 'Strong', color: 'bg-emerald-500' };
};
