import React from 'react';
import { Loader2 } from 'lucide-react';

export interface LoaderProps {
  size?: 'sm' | 'md' | 'lg';
  label?: string;
  className?: string;
}

export const Loader: React.FC<LoaderProps> = ({ size = 'md', label, className = '' }) => {
  const sizes = {
    sm: 'w-4 h-4',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
  };

  return (
    <div className={`flex flex-col items-center justify-center gap-3 ${className}`}>
      <Loader2 className={`${sizes[size]} text-blue-500 animate-spin`} />
      {label && <p className="text-xs text-zinc-400 font-medium animate-pulse">{label}</p>}
    </div>
  );
};

export const FullScreenLoader: React.FC<{ label?: string }> = ({ label = 'Initializing Apex CRM...' }) => {
  return (
    <div className="fixed inset-0 z-50 bg-black flex flex-col items-center justify-center p-6">
      <div className="relative flex items-center justify-center">
        <div className="w-16 h-16 rounded-full border-2 border-blue-600/20 border-t-blue-500 animate-spin" />
        <div className="absolute w-8 h-8 rounded-full bg-blue-600/10 backdrop-blur-md" />
      </div>
      <h3 className="mt-6 text-sm font-semibold tracking-wider uppercase text-zinc-300">{label}</h3>
      <p className="mt-2 text-xs text-zinc-500">Securing Enterprise Session</p>
    </div>
  );
};

export const SkeletonCard: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <div className={`bg-[#181818] border border-white/5 rounded-2xl p-6 animate-pulse ${className}`}>
      <div className="h-4 bg-zinc-800 rounded-md w-1/3 mb-4" />
      <div className="h-8 bg-zinc-800/80 rounded-md w-1/2 mb-3" />
      <div className="h-3 bg-zinc-800/50 rounded-md w-full mb-2" />
      <div className="h-3 bg-zinc-800/50 rounded-md w-4/5" />
    </div>
  );
};
