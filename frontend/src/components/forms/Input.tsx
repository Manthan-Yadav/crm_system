import React from "react";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  startIcon?: React.ReactNode;
  endIcon?: React.ReactNode;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      error,
      helperText,
      startIcon,
      endIcon,
      className = "",
      id,
      disabled,
      ...props
    },
    ref,
  ) => {
    const inputId = id || `inp_${Math.random().toString(36).substr(2, 6)}`;

    return (
      <div className="flex flex-col gap-1.5 w-full">
        {label && (
          <label
            htmlFor={inputId}
            className="mb-1 text-sm font-semibold tracking-wide text-zinc-200 flex items-center justify-between"
          >
            <span>{label}</span>
          </label>
        )}

        <div className="relative flex items-center w-full">
          {startIcon && (
            <div className="absolute left-4 text-zinc-500 pointer-events-none flex items-center justify-center">
              {startIcon}
            </div>
          )}

          <input
            id={inputId}
            ref={ref}
            disabled={disabled}
            className={` w-full rounded-2xl border border-white/10 bg-white/[0.03] text-white text-sm transition-all duration-300 placeholder:text-zinc-500 backdrop-blur-md focus:outline-none focus:border-[#01103A] focus:ring-4 focus:ring-[#01103A]/20 hover:border-white/20 disabled:opacity-50 disabled:cursor-not-allowed

  ${startIcon ? "pl-11" : "pl-4"}
  ${endIcon ? "pr-11" : "pr-4"}

  py-3
  min-h-[50px]

  ${error ? "border-red-500 focus:border-red-500 focus:ring-red-500/20" : ""}

  ${className}
`}
            {...props}
          />

          {endIcon && (
            <div className="absolute right-4 text-zinc-500 flex items-center justify-center">
              {endIcon}
            </div>
          )}
        </div>

        {error ? (
          <p className="mt-2 text-xs font-medium text-red-400">
            <span>{error}</span>
          </p>
        ) : helperText ? (
          <p className="text-xs text-zinc-500 mt-0.5">{helperText}</p>
        ) : null}
      </div>
    );
  },
);

Input.displayName = "Input";
