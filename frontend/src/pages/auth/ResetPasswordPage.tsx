import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { RootState } from '../../redux/store';
import { authApi } from '../../services/api';
import { AuthLayout } from '../../components/layout/AuthLayout';
import { PasswordInput } from '../../components/forms/PasswordInput';
import { Button } from '../../components/ui/Button';
import { Lock, CheckCircle2 } from 'lucide-react';
import { useToast } from '../../hooks/useToast';

export const ResetPasswordPage: React.FC = () => {
  const navigate = useNavigate();
  const { notify } = useToast();
  const otpEmail = useSelector((state: RootState) => state.auth.otpEmail) || '';
  const otpCode = useSelector((state: RootState) => (state.auth as any).otpCode) || '';

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<{ password?: string; confirmPassword?: string }>({});

  const validate = () => {
    const errs: { password?: string; confirmPassword?: string } = {};
    if (!password) errs.password = 'New password is required.';
    else if (password.length < 6) errs.password = 'Password must be at least 6 characters long.';
    if (password !== confirmPassword) errs.confirmPassword = 'Passwords do not match.';

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsLoading(true);

    try {
      const res = await authApi.resetPassword(password, otpEmail, otpCode);
      notify('Password Reset Complete!', res.data.message || 'Your credentials have been updated securely.', 'success');
      navigate('/login');
    } catch (err: any) {
      notify('Reset Error', err.message || 'Could not reset password.', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Create New Password"
      subtitle="Choose a strong, unique password for your enterprise account"
    >
      <form onSubmit={handleReset} className="flex flex-col gap-4">
        <div className="flex justify-center mb-1">
          <div className="p-3.5 rounded-2xl bg-indigo-950/40 border border-indigo-800/40 text-indigo-400">
            <Lock className="w-8 h-8" />
          </div>
        </div>

        <PasswordInput
          label="New Password"
          placeholder="••••••••••••"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={errors.password}
          showStrengthMeter
          required
        />

        <PasswordInput
          label="Confirm New Password"
          placeholder="••••••••••••"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          error={errors.confirmPassword}
          required
        />

        <Button
          type="submit"
          variant="primary"
          size="lg"
          isLoading={isLoading}
          rightIcon={<CheckCircle2 className="w-4 h-4" />}
          className="mt-2"
        >
          Update Password
        </Button>
      </form>
    </AuthLayout>
  );
};
