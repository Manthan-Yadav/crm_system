import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../redux/store';
import { setTheme, toggleNotifications, setLanguage, setTimezone as setReduxTimezone } from '../../redux/uiSlice';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Input } from '../../components/forms/Input';
import { PasswordInput } from '../../components/forms/PasswordInput';
import { mockAuthApi } from '../../services/api';
import { useTranslation } from '../../hooks/useTranslation';
import { LANGUAGE_OPTIONS, SupportedLanguage } from '../../utils/translations';
import {
  Sliders,
  Shield,
  Bell,
  Palette,
  CheckCircle2,
  Lock,
  Globe,
  KeyRound,
  Smartphone,
  Save,
  Moon,
  Sun,
  Eye,
} from 'lucide-react';
import { useToast } from '../../hooks/useToast';

export const TIMEZONE_OPTIONS = [
  { value: 'America/New_York', label: 'UTC-05:00 (Eastern Time US & Canada)' },
  { value: 'America/Los_Angeles', label: 'UTC-08:00 (Pacific Time US & Canada)' },
  { value: 'Europe/London', label: 'UTC+00:00 (London, Dublin, Lisbon)' },
  { value: 'Europe/Paris', label: 'UTC+01:00 (Paris, Berlin, Rome)' },
  { value: 'Asia/Kolkata', label: 'UTC+05:30 (India Standard Time - IST)' },
  { value: 'Asia/Singapore', label: 'UTC+08:00 (Singapore, Hong Kong)' },
  { value: 'Asia/Tokyo', label: 'UTC+09:00 (Tokyo, Seoul)' },
];

export const SettingsPage: React.FC = () => {
  const dispatch = useDispatch();
  const { notify } = useToast();
  const { t, language: currentLang } = useTranslation();
  const activeTheme = useSelector((state: RootState) => state.ui.theme);
  const notificationsEnabled = useSelector((state: RootState) => state.ui.notificationsEnabled);
  const currentTimezone = useSelector((state: RootState) => (state.ui as any).timezone || 'America/New_York');

  const [activeTab, setActiveTab] = useState<'general' | 'security' | 'notifications'>('general');

  // General Settings State
  const [orgName, setOrgName] = useState('Apex Enterprise Global');
  const [timezone, setTimezone] = useState('UTC-05:00 (Eastern Time)');

  // Security Settings State
  const [twoFactor, setTwoFactor] = useState(true);
  const [sessionTimeout, setSessionTimeout] = useState('30');
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [isUpdatingPassword, setIsUpdatingPassword] = useState(false);

  const handleUpdatePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!oldPassword || !newPassword) {
      notify('Validation Error', 'Please enter both current and new password.', 'error');
      return;
    }
    if (newPassword.length < 6) {
      notify('Validation Error', 'New password must be at least 6 characters.', 'error');
      return;
    }
    setIsUpdatingPassword(true);
    try {
      const res = await mockAuthApi.updatePassword({ oldPassword, newPassword });
      notify('Password Updated!', res.data.message || 'Your password has been changed successfully.', 'success');
      setOldPassword('');
      setNewPassword('');
    } catch (err: any) {
      notify('Update Failed', err.message || 'Could not update password.', 'error');
    } finally {
      setIsUpdatingPassword(false);
    }
  };

  const tabs = [
    { id: 'general', label: t('settings.tab_general', 'General'), icon: <Sliders className="w-4 h-4" /> },
    { id: 'security', label: t('settings.tab_security', 'Security'), icon: <Shield className="w-4 h-4" /> },
    { id: 'notifications', label: t('settings.tab_notifications', 'Notifications'), icon: <Bell className="w-4 h-4" /> },
  ];

  const handleSaveSettings = () => {
    notify('Settings Saved', 'Your system preferences have been persisted.', 'success');
  };

  return (
    <div className="flex flex-col gap-6 max-w-5xl mx-auto">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold text-white tracking-tight">{t('settings.title', 'System Settings')}</h1>
        <p className="text-xs sm:text-sm text-zinc-400">
          {t('settings.subtitle', 'Manage workspace preferences, security standards, and UI themes')}
        </p>
      </div>

      {/* Tabs Navigation */}
      <div className="flex items-center gap-2 border-b border-white/10 pb-2 overflow-x-auto">
        {tabs.map((tItem) => (
          <button
            key={tItem.id}
            onClick={() => setActiveTab(tItem.id as any)}
            className={`
              inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all shrink-0
              ${activeTab === tItem.id
                ? 'bg-blue-600/20 text-blue-400 border border-blue-500/40 shadow-sm'
                : 'text-zinc-400 hover:text-white hover:bg-white/5'
              }
            `}
          >
            {tItem.icon}
            <span>{tItem.label}</span>
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="mt-2">
        {/* 1. GENERAL TAB */}
        {activeTab === 'general' && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sliders className="w-5 h-5 text-blue-400" />
                {t('settings.gen_title', 'General System Configuration')}
              </CardTitle>
              <CardDescription>{t('settings.gen_desc', 'Organization domain, time zone, and language settings')}</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-4 text-sm">
              <Input
                label={t('settings.org_name', 'Organization Name')}
                value={orgName}
                onChange={(e) => setOrgName(e.target.value)}
                startIcon={<Globe className="w-4 h-4" />}
              />

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium text-zinc-300">{t('settings.timezone', 'Default Timezone')}</label>
                <select
                  value={currentTimezone}
                  onChange={(e) => {
                    const newTz = e.target.value;
                    dispatch(setReduxTimezone(newTz));
                    notify('Timezone Updated', 'System live time zone preference saved.', 'success');
                  }}
                  className="w-full bg-[#111111] text-white text-sm rounded-xl border border-white/10 p-2.5 focus:outline-none focus:border-blue-500 cursor-pointer"
                >
                  {TIMEZONE_OPTIONS.map((tz) => (
                    <option key={tz.value} value={tz.value}>
                      {tz.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium text-zinc-300">{t('settings.language', 'System Locale / Language')}</label>
                <select
                  value={currentLang}
                  onChange={(e) => {
                    const newLang = e.target.value as SupportedLanguage;
                    dispatch(setLanguage(newLang));
                    notify('Language Changed', 'System UI language updated successfully.', 'success');
                  }}
                  className="w-full bg-[#111111] text-white text-sm rounded-xl border border-white/10 p-2.5 focus:outline-none focus:border-blue-500 cursor-pointer"
                >
                  {LANGUAGE_OPTIONS.map((opt) => (
                    <option key={opt.code} value={opt.code}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="pt-4 flex justify-end">
                <Button variant="primary" size="sm" onClick={handleSaveSettings} leftIcon={<Save className="w-4 h-4" />}>
                  {t('settings.save_settings', 'Save System Preferences')}
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* 2. SECURITY TAB */}
        {activeTab === 'security' && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-emerald-400" />
                {t('settings.sec_title', 'Security & Authentication Policies')}
              </CardTitle>
              <CardDescription>{t('settings.sec_desc', 'Session security parameters and credential management')}</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-5 text-sm">

              <div className="flex items-center justify-between p-4 rounded-2xl bg-zinc-900 border border-white/5">
                <div className="flex flex-col gap-0.5">
                  <span className="font-semibold text-white flex items-center gap-2">
                    <Lock className="w-4 h-4 text-amber-400" />
                    {t('settings.inactivity_timeout', 'Inactivity Session Timeout')}
                  </span>
                  <span className="text-xs text-zinc-400">Automatically logout after idle period</span>
                </div>
                <select
                  value={sessionTimeout}
                  onChange={(e) => setSessionTimeout(e.target.value)}
                  className="bg-black text-white text-xs rounded-xl border border-white/10 p-2 focus:outline-none focus:border-blue-500"
                >
                  <option value="15">15 Minutes</option>
                  <option value="30">30 Minutes</option>
                  <option value="60">1 Hour</option>
                  <option value="120">2 Hours</option>
                </select>
              </div>

              <form onSubmit={handleUpdatePassword} className="flex flex-col gap-3.5 p-4 rounded-2xl bg-zinc-900 border border-white/5 mt-1">
                <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
                  <KeyRound className="w-4 h-4 text-amber-400" /> {t('settings.change_password', 'Change Account Password')}
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <PasswordInput
                    label={t('settings.current_password', 'Current Password')}
                    placeholder="••••••••••••"
                    value={oldPassword}
                    onChange={(e) => setOldPassword(e.target.value)}
                    required
                  />
                  <PasswordInput
                    label={t('settings.new_password', 'New Password')}
                    placeholder="••••••••••••"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    showStrengthMeter
                    required
                  />
                </div>
                <div className="flex justify-end mt-1">
                  <Button type="submit" variant="primary" size="sm" isLoading={isUpdatingPassword} leftIcon={<Save className="w-4 h-4" />}>
                    {t('settings.update_password', 'Update Password')}
                  </Button>
                </div>
              </form>

              <div className="pt-2 flex justify-end">
                <Button variant="outline" size="sm" onClick={handleSaveSettings} leftIcon={<Save className="w-4 h-4" />}>
                  {t('settings.save_security', 'Update Security Policies')}
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* 3. NOTIFICATIONS TAB */}
        {activeTab === 'notifications' && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="w-5 h-5 text-indigo-400" />
                {t('settings.tab_notifications', 'Notification Preferences')}
              </CardTitle>
              <CardDescription>Control alerts, system emails, and activity digests</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-4 text-sm">
              <div className="flex items-center justify-between p-4 rounded-2xl bg-zinc-900 border border-white/5">
                <div>
                  <h4 className="font-semibold text-white">System Activity Bell Alerts</h4>
                  <p className="text-xs text-zinc-400">Receive real-time popover notifications in the navbar</p>
                </div>
                <input
                  type="checkbox"
                  checked={notificationsEnabled}
                  onChange={() => dispatch(toggleNotifications())}
                  className="w-5 h-5 rounded bg-black border-white/20 text-blue-600"
                />
              </div>

              <div className="flex items-center justify-between p-4 rounded-2xl bg-zinc-900 border border-white/5">
                <div>
                  <h4 className="font-semibold text-white">Security & Login Email Alerts</h4>
                  <p className="text-xs text-zinc-400">Receive email notification when sign in occurs on unknown device</p>
                </div>
                <input type="checkbox" defaultChecked className="w-5 h-5 rounded bg-black border-white/20 text-blue-600" />
              </div>

              <div className="pt-2 flex justify-end">
                <Button variant="primary" size="sm" onClick={handleSaveSettings} leftIcon={<Save className="w-4 h-4" />}>
                  {t('settings.save_notifications', 'Save Notification Rules')}
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

      </div>
    </div>
  );
};
