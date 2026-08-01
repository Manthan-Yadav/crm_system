import React from 'react';
import { getInitials } from '../../utils/helpers';

export interface AvatarProps {
  src?: string;
  name?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  status?: 'online' | 'offline' | 'away' | 'busy';
  className?: string;
}

export const Avatar: React.FC<AvatarProps> = ({
  src,
  name = 'User',
  size = 'md',
  status,
  className = '',
}) => {
  const sizeClasses = {
    xs: 'w-6 h-6 text-[10px]',
    sm: 'w-8 h-8 text-xs',
    md: 'w-10 h-10 text-sm',
    lg: 'w-14 h-14 text-base',
    xl: 'w-20 h-20 text-xl',
  };

  const statusColors = {
    online: 'bg-emerald-500',
    offline: 'bg-zinc-500',
    away: 'bg-amber-500',
    busy: 'bg-red-500',
  };

  const statusSize = {
    xs: 'w-1.5 h-1.5',
    sm: 'w-2 h-2',
    md: 'w-2.5 h-2.5',
    lg: 'w-3.5 h-3.5',
    xl: 'w-4 h-4',
  };

  return (
    <div className={`relative inline-block shrink-0 ${className}`}>
      {src ? (
        <img
          src={src}
          alt={name}
          className={`${sizeClasses[size]} rounded-full object-cover border border-white/10 shadow-sm`}
          referrerPolicy="no-referrer"
        />
      ) : (
        <div
          className={`
            ${sizeClasses[size]} rounded-full bg-gradient-to-br from-blue-900 to-indigo-950
            border border-blue-500/30 text-blue-200 font-semibold flex items-center justify-center shadow-inner
          `}
        >
          {getInitials(name)}
        </div>
      )}

      {status && (
        <span
          className={`
            absolute bottom-0 right-0 rounded-full ring-2 ring-black ${statusColors[status]} ${statusSize[size]}
          `}
        />
      )}
    </div>
  );
};
