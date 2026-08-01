import React, { useRef, useState, useEffect } from 'react';

export interface OTPInputProps {
  length?: number;
  value: string;
  onChange: (otp: string) => void;
  error?: string;
  disabled?: boolean;
}

export const OTPInput: React.FC<OTPInputProps> = ({
  length = 6,
  value,
  onChange,
  error,
  disabled = false,
}) => {
  const [otpValues, setOtpValues] = useState<string[]>(Array(length).fill(''));
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    const arr = value.split('').slice(0, length);
    const filled = [...arr, ...Array(length - arr.length).fill('')];
    setOtpValues(filled);
  }, [value, length]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>, index: number) => {
    const val = e.target.value.replace(/[^0-9]/g, '');
    if (!val) {
      const newOtp = [...otpValues];
      newOtp[index] = '';
      setOtpValues(newOtp);
      onChange(newOtp.join(''));
      return;
    }

    const char = val.slice(-1);
    const newOtp = [...otpValues];
    newOtp[index] = char;
    setOtpValues(newOtp);
    onChange(newOtp.join(''));

    // Auto-focus next input
    if (index < length - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, index: number) => {
    if (e.key === 'Backspace' && !otpValues[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLDivElement>) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData('text').replace(/[^0-9]/g, '').slice(0, length);
    if (pasted) {
      const digits = pasted.split('');
      const newOtp = [...digits, ...Array(length - digits.length).fill('')];
      setOtpValues(newOtp);
      onChange(newOtp.join(''));
      const nextIndex = Math.min(digits.length, length - 1);
      inputRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <div className="flex flex-col items-center gap-3 w-full" onPaste={handlePaste}>
      <div className="flex items-center justify-between gap-2 sm:gap-3 w-full max-w-sm">
        {Array.from({ length }).map((_, idx) => (
          <input
            key={idx}
            ref={(el) => {
              inputRefs.current[idx] = el;
            }}
            type="text"
            inputMode="numeric"
            maxLength={1}
            disabled={disabled}
            value={otpValues[idx] || ''}
            onChange={(e) => handleChange(e, idx)}
            onKeyDown={(e) => handleKeyDown(e, idx)}
            className={`
              w-11 h-12 sm:w-12 sm:h-14 text-center text-xl font-bold rounded-xl bg-[#111111] text-white border
              transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500/50 select-none
              ${
                error
                  ? 'border-red-500/80 ring-red-500/30'
                  : otpValues[idx]
                  ? 'border-blue-500 bg-blue-950/20 text-blue-200'
                  : 'border-white/10 hover:border-white/20'
              }
            `}
          />
        ))}
      </div>
      {error && <p className="text-xs text-red-400 font-medium text-center">{error}</p>}
    </div>
  );
};
