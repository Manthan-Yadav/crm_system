import React, { useState } from 'react';
import { Eye, EyeOff, Lock } from 'lucide-react';
import { Input, InputProps } from './Input';
import { calculatePasswordStrength } from '../../utils/helpers';

export interface PasswordInputProps extends Omit<InputProps, 'type'> {
  showStrengthMeter?: boolean;
}

export const PasswordInput = React.forwardRef<HTMLInputElement, PasswordInputProps>(
  ({ label = 'Password', showStrengthMeter = false, value, onChange, ...props }, ref) => {
    const [showPassword, setShowPassword] = useState(false);
    const passwordStr = typeof value === 'string' ? value : '';
    const strength = calculatePasswordStrength(passwordStr);

    return (
      <div className="flex flex-col gap-2 w-full">
        <Input
          ref={ref}
          type={showPassword ? 'text' : 'password'}
          label={label}
          value={value}
          onChange={onChange}
          startIcon={<Lock className="w-4 h-4" />}
          endIcon={
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="text-zinc-400 hover:text-white transition-colors focus:outline-none p-1 rounded-md"
              title={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          }
          {...props}
        />

        {showStrengthMeter && passwordStr.length > 0 && (
          <div className="flex flex-col gap-1 mt-1">
            <div className="flex items-center justify-between text-[11px] text-zinc-400">
              <span>Password Strength:</span>
              <span className={`font-semibold ${strength.score >= 3 ? 'text-emerald-400' : 'text-amber-400'}`}>
                {strength.label}
              </span>
            </div>
            <div className="flex gap-1 h-1.5 w-full bg-zinc-800 rounded-full overflow-hidden">
              {[1, 2, 3, 4].map((step) => (
                <div
                  key={step}
                  className={`h-full flex-1 transition-all duration-300 ${
                    step <= strength.score ? strength.color : 'bg-zinc-800'
                  }`}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }
);

PasswordInput.displayName = 'PasswordInput';
