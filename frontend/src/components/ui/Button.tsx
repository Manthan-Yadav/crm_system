import React from "react";
import { Loader2 } from "lucide-react";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "danger" | "ghost" | "accent";
  size?: "sm" | "md" | "lg";
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = "primary",
  size = "md",
  isLoading = false,
  leftIcon,
  rightIcon,
  fullWidth = false,
  className = "",
  disabled,
  id,
  ...props
}) => {
  const baseStyles =
    "inline-flex items-center justify-center font-semibold rounded-2xl transition-all duration-300 ease-out focus:outline-none focus:ring-4 focus:ring-[#01103A]/20 disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none active:scale-[0.98] hover:-translate-y-0.5 select-none";
  const sizeStyles = {
    sm: "px-4 py-2 text-xs gap-2 min-h-[38px]",
    md: "px-5 py-3 text-sm gap-2 min-h-[48px]",
    lg: "px-7 py-4 text-base gap-2.5 min-h-[56px]",
  };

  const variantStyles = {
    primary:
      "bg-[#01103A] hover:bg-[#021955] text-white border border-white/10 shadow-[0_10px_30px_rgba(1,16,58,0.45)] hover:shadow-[0_15px_40px_rgba(1,16,58,0.6)]",
    accent:
      "bg-white text-black hover:bg-zinc-100 border border-white shadow-lg",
    secondary:
      "bg-white/5 hover:bg-white/10 text-white border border-white/10 hover:border-white/20",
    outline:
      "bg-transparent text-white border border-white/15 hover:bg-white/5 hover:border-white/25",
    danger:
      "bg-red-600/90 hover:bg-red-600 text-white shadow-md shadow-red-950/40 focus:ring-red-500 border border-red-500/30",
    ghost:
      "bg-transparent hover:bg-white/10 text-zinc-300 hover:text-white focus:ring-zinc-500",
  };

  return (
    <button
      id={id || `btn_${Math.random().toString(36).substr(2, 6)}`}
      disabled={disabled || isLoading}
      className={`
        ${baseStyles}
        ${sizeStyles[size]}
        ${variantStyles[variant]}
        ${fullWidth ? "w-full" : ""}
        ${className}
      `}
      {...props}
    >
      {isLoading ? (
        <Loader2 className="w-4 h-4 animate-spin text-current" />
      ) : (
        <>
          {leftIcon && <span className="inline-flex shrink-0">{leftIcon}</span>}
          <span>{children}</span>
          {rightIcon && (
            <span className="inline-flex shrink-0">{rightIcon}</span>
          )}
        </>
      )}
    </button>
  );
};
