import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { loginSuccess, setLoading, setOtpEmail } from '../../redux/authSlice';
import { mockAuthApi } from '../../services/api';
import { AuthLayout } from '../../components/layout/AuthLayout';
import { Input } from '../../components/forms/Input';
import { PasswordInput } from '../../components/forms/PasswordInput';
import { Button } from '../../components/ui/Button';
import { User, Mail, Phone, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useToast } from '../../hooks/useToast';

export const RegisterPage: React.FC = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { notify } = useToast();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [agreeTerms, setAgreeTerms] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!fullName.trim()) errs.fullName = 'Full name is required.';
    if (!email) errs.email = 'Email address is required.';
    else if (!/\S+@\S+\.\S+/.test(email)) errs.email = 'Valid email is required.';
    if (!phoneNumber) errs.phoneNumber = 'Phone number is required.';
    if (!password) errs.password = 'Password is required.';
    else if (password.length < 8) errs.password = 'Password must be at least 8 characters.';
    if (password !== confirmPassword) errs.confirmPassword = 'Passwords do not match.';
    if (!agreeTerms) errs.agreeTerms = 'You must accept the terms of service.';

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsLoading(true);
    dispatch(setLoading(true));

    try {
      const res = await mockAuthApi.register({ fullName, email, phoneNumber, password });
      dispatch(setOtpEmail(email));
      dispatch(loginSuccess({ user: res.data.user, token: res.data.token }));
      notify('Registration Successful!', 'Verification code sent to your email. Please verify OTP.', 'success');
      navigate('/dashboard');
    } catch (err: any) {
      notify('Registration Failed', err.message || 'Could not register account.', 'error');
    } finally {
      setIsLoading(false);
      dispatch(setLoading(false));
    }
  };

  return (
    <AuthLayout
      title="Create Enterprise Account"
      subtitle="Join your company workforce on Apex CRM Core"
    >
      <form onSubmit={handleRegister} className="flex flex-col gap-3.5">
        <Input
          label="Full Name"
          type="text"
          placeholder="e.g. Jordan Vance"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          error={errors.fullName}
          startIcon={<User className="w-4 h-4" />}
          required
        />

        <Input
          label="Work Email"
          type="email"
          placeholder="jordan.vance@company.corp"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={errors.email}
          startIcon={<Mail className="w-4 h-4" />}
          required
        />

        <Input
          label="Phone Number"
          type="tel"
          placeholder="+1 (555) 019-2834"
          value={phoneNumber}
          onChange={(e) => setPhoneNumber(e.target.value)}
          error={errors.phoneNumber}
          startIcon={<Phone className="w-4 h-4" />}
          required
        />

        <PasswordInput
          label="Password"
          placeholder="••••••••••••"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={errors.password}
          showStrengthMeter
          required
        />

        <PasswordInput
          label="Confirm Password"
          placeholder="••••••••••••"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          error={errors.confirmPassword}
          required
        />

        <label className="flex items-start gap-2 text-xs text-zinc-300 mt-1 cursor-pointer">
          <input
            type="checkbox"
            checked={agreeTerms}
            onChange={(e) => setAgreeTerms(e.target.checked)}
            className="w-4 h-4 rounded bg-[#111111] border-white/20 text-blue-600 focus:ring-blue-500/40 mt-0.5"
          />
          <span>
            I agree to the <span className="text-blue-400 underline">Terms of Service</span> and{' '}
            <span className="text-blue-400 underline">Privacy Policy</span>.
          </span>
        </label>
        {errors.agreeTerms && <p className="text-xs text-red-400">{errors.agreeTerms}</p>}

        <Button
          type="submit"
          variant="primary"
          size="lg"
          isLoading={isLoading}
          rightIcon={<ArrowRight className="w-4 h-4" />}
          className="mt-2"
        >
          Create Work Account
        </Button>

        <div className="text-center text-xs text-zinc-400 mt-2">
          Already have an account?{' '}
          <Link to="/login" className="text-blue-400 hover:text-blue-300 font-semibold transition-colors">
            Sign In Link
          </Link>
        </div>
      </form>
    </AuthLayout>
  );
};
