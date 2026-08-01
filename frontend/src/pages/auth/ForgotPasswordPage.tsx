import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { setOtpEmail } from '../../redux/authSlice';
import { authApi } from '../../services/api';
import { AuthLayout } from '../../components/layout/AuthLayout';
import { Input } from '../../components/forms/Input';
import { Button } from '../../components/ui/Button';
import { Mail, ArrowLeft, KeyRound } from 'lucide-react';
import { useToast } from '../../hooks/useToast';

export const ForgotPasswordPage: React.FC = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { notify } = useToast();

  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !/\S+@\S+\.\S+/.test(email)) {
      setError('Please enter a valid work email address.');
      return;
    }
    setError('');
    setIsLoading(true);

    try {
      const res = await authApi.forgotPassword(email);
      dispatch(setOtpEmail(email));
      notify('OTP Sent!', res.data.message || `6-digit verification code dispatched to ${email}`, 'success');
      navigate('/verify-otp');
    } catch (err: any) {
      notify('Error', err.message || 'Failed to dispatch verification code.', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Reset Password"
      subtitle="Enter your work email address to receive a 6-digit OTP code"
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div className="flex justify-center mb-2">
          <div className="p-3.5 rounded-2xl bg-blue-950/40 border border-blue-800/40 text-blue-400">
            <KeyRound className="w-8 h-8" />
          </div>
        </div>

        <Input
          label="Work Email Address"
          type="email"
          placeholder="alexander.wright@apex.corp"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={error}
          startIcon={<Mail className="w-4 h-4" />}
          required
        />

        <Button
          type="submit"
          variant="primary"
          size="lg"
          isLoading={isLoading}
          className="mt-2"
        >
          Send OTP Code
        </Button>

        <div className="text-center mt-2">
          <Link
            to="/login"
            className="inline-flex items-center gap-2 text-xs font-medium text-zinc-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Sign In
          </Link>
        </div>
      </form>
    </AuthLayout>
  );
};
