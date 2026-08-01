import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../../redux/store';
import { useNavigate } from 'react-router-dom';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../../components/ui/Card';
import { Avatar } from '../../components/ui/Avatar';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Modal } from '../../components/ui/Modal';
import { PasswordInput } from '../../components/forms/PasswordInput';
import {
  User,
  Mail,
  Phone,
  Building2,
  Calendar,
  KeyRound,
  Edit3,
  ShieldCheck,
  Smartphone,
  Lock,
} from 'lucide-react';
import { useToast } from '../../hooks/useToast';
import { authApi } from '../../services/api';
import { useTranslation } from '../../hooks/useTranslation';

export const ProfilePage: React.FC = () => {
  const navigate = useNavigate();
  const { notify } = useToast();
  const { t } = useTranslation();
  const user = useSelector((state: RootState) => state.auth.user);

  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [isUpdating, setIsUpdating] = useState(false);

  const handlePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentPassword || !newPassword) {
      notify('Validation Error', 'Please enter both current and new passwords.', 'error');
      return;
    }

    try {
      setIsUpdating(true);
      await authApi.updatePassword({ oldPassword: currentPassword, newPassword });
      notify('Password Updated', 'Your security password has been changed successfully.', 'success');
      setIsPasswordModalOpen(false);
      setCurrentPassword('');
      setNewPassword('');
    } catch (err: any) {
      notify('Password Update Failed', err.response?.data?.message || 'Current password incorrect.', 'error');
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Profile Header Banner */}
      <div className="p-8 rounded-3xl bg-gradient-to-r from-zinc-900 via-zinc-950 to-black border border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-center gap-5">
          <Avatar src={user?.avatarUrl} name={user?.fullName} size="xl" status="online" />
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center gap-3 flex-wrap">
              <h1 className="text-2xl font-extrabold text-white">{user?.fullName}</h1>
              <Badge role={user?.role} size="md" />
            </div>
            <p className="text-sm text-zinc-400">{user?.email}</p>
            <p className="text-xs text-zinc-500 font-mono">User ID: {user?.id}</p>
          </div>
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto">
          <Button
            variant="outline"
            size="md"
            leftIcon={<KeyRound className="w-4 h-4 text-amber-400" />}
            onClick={() => setIsPasswordModalOpen(true)}
          >
            {t("profile.change_password", "Change Password")}
          </Button>
          <Button
            variant="primary"
            size="md"
            leftIcon={<Edit3 className="w-4 h-4" />}
            onClick={() => navigate('/profile/edit')}
          >
            {t("profile.edit_profile", "Edit Profile")}
          </Button>
        </div>
      </div>

      {/* Details Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Personal Credentials */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="w-5 h-5 text-blue-400" />
              {t("profile.personal_credentials", "Personal Credentials")}
            </CardTitle>
            <CardDescription>Primary account contact & role details</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-4 text-sm">
            <div className="flex items-center justify-between p-3 rounded-xl bg-zinc-900 border border-white/5">
              <span className="text-zinc-400 flex items-center gap-2">
                <User className="w-4 h-4 text-zinc-500" /> {t("dashboard.full_name", "Full Name")}
              </span>
              <span className="font-semibold text-white">{user?.fullName}</span>
            </div>

            <div className="flex items-center justify-between p-3 rounded-xl bg-zinc-900 border border-white/5">
              <span className="text-zinc-400 flex items-center gap-2">
                <Mail className="w-4 h-4 text-zinc-500" /> {t("dashboard.work_email", "Work Email")}
              </span>
              <span className="font-semibold text-white truncate max-w-[200px]">{user?.email}</span>
            </div>

            <div className="flex items-center justify-between p-3 rounded-xl bg-zinc-900 border border-white/5">
              <span className="text-zinc-400 flex items-center gap-2">
                <Phone className="w-4 h-4 text-zinc-500" /> {t("dashboard.phone_number", "Phone Number")}
              </span>
              <span className="font-semibold text-white">{user?.phoneNumber || '+1 (555) 019-2834'}</span>
            </div>

            <div className="flex items-center justify-between p-3 rounded-xl bg-zinc-900 border border-white/5">
              <span className="text-zinc-400 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-zinc-500" /> System Role Badge
              </span>
              <Badge role={user?.role} size="sm" />
            </div>
          </CardContent>
        </Card>

        {/* Organizational Details */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Building2 className="w-5 h-5 text-indigo-400" />
              {t("profile.org_scope", "Organizational Scope")}
            </CardTitle>
            <CardDescription>Department tier and security access logs</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-4 text-sm">
            <div className="flex items-center justify-between p-3 rounded-xl bg-zinc-900 border border-white/5">
              <span className="text-zinc-400 flex items-center gap-2">
                <Building2 className="w-4 h-4 text-zinc-500" /> {t("profile.department", "Department")}
              </span>
              <span className="font-semibold text-white">{user?.department || 'Executive Operations'}</span>
            </div>

            <div className="flex items-center justify-between p-3 rounded-xl bg-zinc-900 border border-white/5">
              <span className="text-zinc-400 flex items-center gap-2">
                <Calendar className="w-4 h-4 text-zinc-500" /> {t("profile.member_since", "Member Since")}
              </span>
              <span className="font-semibold text-white">{user?.createdAt || '2024-01-15'}</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Password Modal */}
      <Modal
        isOpen={isPasswordModalOpen}
        onClose={() => setIsPasswordModalOpen(false)}
        title="Change Password"
        description="Provide current and new password credentials"
      >
        <form onSubmit={handlePasswordSubmit} className="flex flex-col gap-4">
          <PasswordInput
            label="Current Password"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            required
          />
          <PasswordInput
            label="New Password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            showStrengthMeter
            required
          />
          <div className="flex justify-end gap-3 mt-4">
            <Button variant="outline" size="sm" type="button" onClick={() => setIsPasswordModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" size="sm" type="submit" isLoading={isUpdating}>
              Update Password
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
