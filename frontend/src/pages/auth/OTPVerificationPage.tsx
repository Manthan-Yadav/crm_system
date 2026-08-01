import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../../redux/store';
import { setOtpCode } from '../../redux/authSlice';
import { authApi } from '../../services/api';
import { AuthLayout } from '../../components/layout/AuthLayout';
import { OTPInput } from '../../components/forms/OTPInput';
import { Button } from '../../components/ui/Button';
import { ShieldCheck, RotateCcw, ArrowRight } from 'lucide-react';
import { useToast } from '../../hooks/useToast';

export const OTPVerificationPage: React.FC = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { notify } = useToast();
  const otpEmail = useSelector((state: RootState) => state.auth.otpEmail) || '';

  const [otp, setOtp] = useState('');
  const [countdown, setCountdown] = useState(60);
  const [canResend, setCanResend] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    let timer: any;
    if (countdown > 0) {
      timer = setInterval(() => {
        setCountdown((prev) => prev - 1);
      }, 1000);
    } else {
      setCanResend(true);
    }
    return () => clearInterval(timer);
  }, [countdown]);

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    if (otp.length < 6) {
      setError('Please enter the complete 6-digit verification code.');
      return;
    }
    setError('');
    setIsLoading(true);

    try {
      await authApi.verifyOtp(otp, otpEmail);
      dispatch(setOtpCode(otp));
      notify('OTP Verified!', 'Security token validated successfully.', 'success');
      navigate('/reset-password');
    } catch (err: any) {
      setError(err.message || 'Invalid OTP code.');
      notify('Verification Error', err.message || 'Invalid code', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const handleResend = async () => {
    try {
      setCountdown(60);
      setCanResend(false);
      setOtp('');
      setError('');
      await authApi.forgotPassword(otpEmail);
      notify('New Code Sent', `Resent 6-digit OTP code to ${otpEmail}`, 'info');
    } catch (err: any) {
      notify('Resend Failed', err.message || 'Could not resend OTP code.', 'error');
    }
  };

  return (
    <AuthLayout
      title="Security Verification"
      subtitle={`Enter the 6-digit authorization code sent to ${otpEmail}`}
    >
      <form onSubmit={handleVerify} className="flex flex-col gap-5">
        <div className="flex justify-center mb-1">
          <div className="p-3.5 rounded-2xl bg-emerald-950/40 border border-emerald-800/40 text-emerald-400">
            <ShieldCheck className="w-8 h-8" />
          </div>
        </div>

        <OTPInput
          length={6}
          value={otp}
          onChange={(val) => {
            setOtp(val);
            if (error) setError('');
          }}
          error={error}
          disabled={isLoading}
        />

        {/* Countdown Timer & Resend */}
        <div className="flex items-center justify-between text-xs text-zinc-400 px-1">
          <span>
            {canResend ? (
              <span className="text-zinc-400">Didn't get the code?</span>
            ) : (
              <span>Resend available in <strong className="text-white font-mono">{countdown}s</strong></span>
            )}
          </span>

          <button
            type="button"
            disabled={!canResend}
            onClick={handleResend}
            className={`
              inline-flex items-center gap-1 font-semibold transition-colors
              ${canResend ? 'text-blue-400 hover:text-blue-300 cursor-pointer' : 'text-zinc-600 cursor-not-allowed'}
            `}
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Resend Code</span>
          </button>
        </div>

        <Button
          type="submit"
          variant="primary"
          size="lg"
          isLoading={isLoading}
          rightIcon={<ArrowRight className="w-4 h-4" />}
          className="mt-2"
        >
          Verify Authorization Code
        </Button>
      </form>
    </AuthLayout>
  );
};
