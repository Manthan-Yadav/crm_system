import React from 'react';
import { Role } from '../../types';
import { getRoleBadgeColor } from '../../utils/helpers';

export interface BadgeProps {
  children?: React.ReactNode;
  role?: Role;
  variant?: 'success' | 'warning' | 'error' | 'info' | 'neutral' | 'accent';
  size?: 'sm' | 'md';
  className?: string;
  dot?: boolean;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  role,
  variant,
  size = 'md',
  className = '',
  dot = true,
}) => {
  const sizeClasses = {
    sm: 'px-2 py-0.5 text-[11px]',
    md: 'px-2.5 py-1 text-xs',
  };

  if (role) {
    const roleColors = getRoleBadgeColor(role);
    return (
      <span
        className={`
          inline-flex items-center gap-1.5 font-medium rounded-full border shadow-sm ${sizeClasses[size]}
          ${roleColors.bg} ${roleColors.text} ${roleColors.border} ${className}
        `}
      >
        {dot && <span className={`w-1.5 h-1.5 rounded-full ${roleColors.dot}`} />}
        <span>{role}</span>
      </span>
    );
  }

  const variantStyles = {
    success: 'bg-emerald-950/60 text-emerald-300 border-emerald-800/40',
    warning: 'bg-amber-950/60 text-amber-300 border-amber-800/40',
    error: 'bg-red-950/60 text-red-300 border-red-800/40',
    info: 'bg-blue-950/60 text-blue-300 border-blue-800/40',
    neutral: 'bg-zinc-800/60 text-zinc-300 border-zinc-700/40',
    accent: 'bg-indigo-950/60 text-indigo-300 border-indigo-800/40',
  };

  const dotColors = {
    success: 'bg-emerald-400',
    warning: 'bg-amber-400',
    error: 'bg-red-400',
    info: 'bg-blue-400',
    neutral: 'bg-zinc-400',
    accent: 'bg-indigo-400',
  };

  const currentVariant = variant || 'neutral';

  return (
    <span
      className={`
        inline-flex items-center gap-1.5 font-medium rounded-full border shadow-sm ${sizeClasses[size]}
        ${variantStyles[currentVariant]} ${className}
      `}
    >
      {dot && <span className={`w-1.5 h-1.5 rounded-full ${dotColors[currentVariant]}`} />}
      <span>{children}</span>
    </span>
  );
};
