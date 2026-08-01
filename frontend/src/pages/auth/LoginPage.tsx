import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { loginSuccess, setLoading, setError } from '../../redux/authSlice';
import { mockAuthApi } from '../../services/api';
import { AuthLayout } from '../../components/layout/AuthLayout';
import { Input } from '../../components/forms/Input';
import { PasswordInput } from '../../components/forms/PasswordInput';
import { Button } from '../../components/ui/Button';
import { Mail, ArrowRight, ShieldCheck } from 'lucide-react';
import { useToast } from '../../hooks/useToast';
import { Role } from '../../types';

export const LoginPage: React.FC = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { notify } = useToast();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});

  const validate = () => {
    const errs: { email?: string; password?: string } = {};
    if (!email) errs.email = 'Email address is required.';
    else if (!/\S+@\S+\.\S+/.test(email)) errs.email = 'Please enter a valid email address.';
    if (!password) errs.password = 'Password is required.';
    else if (password.length < 6) errs.password = 'Password must be at least 6 characters.';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsLoading(true);
    dispatch(setLoading(true));

    try {
      const res = await mockAuthApi.login({ email, password });
      dispatch(loginSuccess({ user: res.data.user, token: res.data.token }));
      notify('Welcome Back!', `Logged in as ${res.data.user.fullName} (${res.data.user.role})`, 'success');
      navigate('/dashboard');
    } catch (err: any) {
      dispatch(setError(err.message || 'Authentication failed. Please check your credentials.'));
      notify('Authentication Failed', err.message || 'Invalid credentials', 'error');
    } finally {
      setIsLoading(false);
      dispatch(setLoading(false));
    }
  };

  const handleQuickFill = (filledEmail: string, role: Role) => {
    setEmail(filledEmail);
    setPassword('ApexSecure2026!');
    setErrors({});
    notify('Credentials Filled', `Loaded ${role} demo account details.`, 'info');
  };

  return (
    <AuthLayout
      title="Welcome to Apex CRM"
      subtitle="Sign in to your enterprise workstation account"
      onQuickFillDemo={handleQuickFill}
    >
      <form onSubmit={handleLogin} className="flex flex-col gap-4">
        <Input
          label="Work Email"
          type="email"
          placeholder="name@company.corp"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={errors.email}
          startIcon={<Mail className="w-4 h-4" />}
          required
        />

        <div className="flex flex-col gap-1">
          <PasswordInput
            label="Password"
            placeholder="••••••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            error={errors.password}
            required
          />

          <div className="flex items-center justify-between mt-1 text-xs">
            <label className="flex items-center gap-2 text-zinc-300 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="w-4 h-4 rounded bg-[#111111] border-white/20 text-blue-600 focus:ring-blue-500/40"
              />
              <span>Remember this device</span>
            </label>

            <Link
              to="/forgot-password"
              className="text-blue-400 hover:text-blue-300 font-medium transition-colors"
            >
              Forgot password?
            </Link>
          </div>
        </div>

        <Button
          type="submit"
          variant="primary"
          size="lg"
          isLoading={isLoading}
          rightIcon={<ArrowRight className="w-4 h-4" />}
          className="mt-2"
        >
          Sign In
        </Button>

        <div className="text-center text-xs text-zinc-400 mt-3">
          Don't have an enterprise account?{' '}
          <Link to="/register" className="text-blue-400 hover:text-blue-300 font-semibold transition-colors">
            Register here
          </Link>
        </div>
      </form>
    </AuthLayout>
  );
};
