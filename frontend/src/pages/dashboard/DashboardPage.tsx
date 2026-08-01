import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "../../redux/store";
import { useNavigate } from "react-router-dom";
import { Bell, TrendingUp } from "lucide-react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "../../components/ui/Card";
import { Badge } from "../../components/ui/Badge";
import { Avatar } from "../../components/ui/Avatar";
import { Button } from "../../components/ui/Button";
import { Modal } from "../../components/ui/Modal";
import { PasswordInput } from "../../components/forms/PasswordInput";
import { authApi, MOCK_LOGIN_ACTIVITIES } from "../../services/api";
import { User as UserType } from "../../types";
import {
  Users,
  User,
  ShieldCheck,
  UserCheck,
  Building2,
  Clock,
  Sparkles,
  ArrowUpRight,
  PlusCircle,
  KeyRound,
  Laptop,
  CheckCircle2,
  XCircle,
  Mail,
  Phone,
  BarChart3,
  Globe2,
} from "lucide-react";
import { useToast } from "../../hooks/useToast";
import { useTranslation } from "../../hooks/useTranslation";

export const DashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { notify } = useToast();
  const { t } = useTranslation();
  const user = useSelector((state: RootState) => state.auth.user);
  const selectedTimezone = useSelector((state: RootState) => (state.ui as any).timezone || 'America/New_York');

  const [dbUsers, setDbUsers] = useState<UserType[]>([]);
  const [loadingUsers, setLoadingUsers] = useState(false);

  useEffect(() => {
    if (user?.role === 'Admin') {
      setLoadingUsers(true);
      authApi.getAllUsers()
        .then((fetchedUsers) => {
          setDbUsers(fetchedUsers);
        })
        .finally(() => setLoadingUsers(false));
    }
  }, [user?.role]);

  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const currentTime = now.toLocaleTimeString([], {
    timeZone: selectedTimezone,
    hour: "2-digit",
    minute: "2-digit",
  });

  const currentDate = now.toLocaleDateString([], {
    timeZone: selectedTimezone,
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [isUpdatingPassword, setIsUpdatingPassword] = useState(false);

  const handlePasswordChangeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPassword || newPassword.length < 8) {
      notify(
        "Password Error",
        "New password must be at least 8 characters.",
        "error",
      );
      return;
    }
    setIsUpdatingPassword(true);
    setTimeout(() => {
      setIsUpdatingPassword(false);
      setIsPasswordModalOpen(false);
      setCurrentPassword("");
      setNewPassword("");
      notify(
        "Security Updated",
        "Your account password has been updated.",
        "success",
      );
    }, 600);
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Welcome Card */}
      <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-r from-[#1B2A6B] via-[#111A46] to-[#08101F] bg-[length:200%_200%] p-10 border border-[#355ECF]/20 shadow-[0_30px_80px_rgba(1,16,58,.35)]">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <Avatar
              src={user?.avatarUrl}
              name={user?.fullName}
              size="xl"
              status="online"
            />
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2.5 flex-wrap">
                <div className="space-y-2">
                  <p className="text-xs font-semibold tracking-[0.35em] uppercase text-[#4A7BFF]/80">
                    {t("nav.good_morning", "Good Morning")}
                  </p>

                  <h1 className="text-4xl font-extrabold tracking-tight text-white">
                    {t("nav.welcome_back", "Welcome back")},
                    <span className="block">{user?.fullName}</span>
                  </h1>
                  <Badge role={user?.role} size="sm" />
                </div>
              </div>
              <p className=" mt-3 flex flex-wrap items-center gap-3 text-sm text-zinc-300 ">
                <Building2 className="w-4 h-4 text-blue-400" />
                <span>{user?.department || "Operations Management"}</span>
                <span>•</span>
                <Clock className="w-4 h-4 text-emerald-400" />
                <span>Last login: {user?.lastLogin || "Just now"}</span>
              </p>
            </div>
          </div>

          <div className="flex h-full flex-col items-end justify-between">
            <div className="space-y-3 text-right">
              <div className="flex items-center justify-end gap-2 text-sm text-[#4A7BFF]">
                <span className="h-2.5 w-2.5 rounded-full bg-[#4A7BFF] animate-pulse"></span>
                Online
              </div>

              <p className="text-2xl font-bold font-mono text-white tracking-wider">{currentTime}</p>

              <p className="text-zinc-400 text-sm">{currentDate}</p>
              <p className="text-[11px] text-blue-400/90 font-mono flex items-center justify-end gap-1 mt-0.5">
                <Globe2 className="w-3 h-3" /> {selectedTimezone}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Grid Row 1: Metrics Overview - Admin & Team Leader Only */}
      {(user?.role === 'Admin' || user?.role === 'Team Leader') && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card
            hoverEffect
            className=" group h-[220px] p-7 border border-white/10 hover:border-[#355ECF]/30 hover:-translate-y-1 transition-all duration-300"
          >
            <div className="flex items-start justify-between">
              <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                {t("dashboard.active_deals", "Active Deals")}
              </span>
              <div className=" flex h-16 w-16 items-center justify-center  rounded-2xl bg-blue-950/60 border border-blue-800/40 text-blue-400 shadow-[0_12px_35px_rgba(1,16,58,.45)] transition-all duration-300 group-hover:scale-105">
                <BarChart3 className="w-8 h-8" />
              </div>
            </div>
            <div className="mt-6">
              <h2 className="text-[32px] leading-none font-extrabold tracking-tight text-white">
                $1,248,500
              </h2>

              <div className="mt-4 flex items-center gap-2">
                <span className="flex items-center gap-1 rounded-full border border-blue-800/40 bg-blue-950/60 px-2.5 py-1 text-xs font-semibold text-blue-400">
                  <TrendingUp className="w-5 h-5" />
                  14.2%
                </span>

                <span className="text-sm text-zinc-400">{t("dashboard.vs_last_month", "vs last month")}</span>
              </div>
            </div>
          </Card>

          <Card
            hoverEffect
            className="group h-[220px] p-7 border border-white/10 hover:border-[#355ECF]/30 hover:-translate-y-1 transition-all duration-300"
          >
            {/* Header */}
            <div className="flex items-start justify-between">
              <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                {t("dashboard.team_capacity", "Team Capacity")}
              </span>

              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-purple-950/60 border border-purple-800/40 text-purple-400 shadow-[0_12px_35px_rgba(1,16,58,.45)] transition-all duration-300 group-hover:scale-105">
                <Users className="w-8 h-8" />
              </div>
            </div>

            {/* Value */}
            <div className="mt-6">
              <h2 className="text-[42px] leading-none font-extrabold tracking-tight text-white">
                48
              </h2>

              <div className="mt-4 flex items-center gap-2">
                <span className="rounded-full border border-purple-800/40 bg-purple-950/60 px-2.5 py-1 text-xs font-semibold text-purple-400">
                  Staff
                </span>

                <span className="text-sm text-zinc-400">4 {t("dashboard.departments", "Departments")}</span>
              </div>
            </div>
          </Card>

          <Card
            hoverEffect
            className="group h-[220px] p-7 border border-white/10 hover:border-[#355ECF]/30 hover:-translate-y-1 transition-all duration-300"
          >
            {/* Header */}
            <div className="flex items-start justify-between">
              <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                {t("dashboard.security_health", "Security Health")}
              </span>

              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-950/60 border border-emerald-800/40 text-emerald-400 shadow-[0_12px_35px_rgba(1,16,58,.45)] transition-all duration-300 group-hover:scale-105">
                <ShieldCheck className="w-8 h-8" />
              </div>
            </div>

            {/* Value */}
            <div className="mt-6">
              <h2 className="text-[42px] leading-none font-extrabold tracking-tight text-white">
                98.4%
              </h2>

              <div className="mt-4 flex items-center gap-2">
                <span className="rounded-full border border-emerald-800/40 bg-emerald-950/60 px-2.5 py-1 text-xs font-semibold text-emerald-400">
                  2FA Enabled
                </span>

                <span className="text-sm text-zinc-400">{t("dashboard.protected", "Protected")}</span>
              </div>
            </div>
          </Card>

          <Card
            hoverEffect
            className="group h-[220px] p-7 border border-white/10 hover:border-[#355ECF]/30 hover:-translate-y-1 transition-all duration-300"
          >
            {/* Header */}
            <div className="flex items-start justify-between">
              <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                {t("dashboard.client_accounts", "Client Accounts")}
              </span>

              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-950/60 border border-amber-800/40 text-amber-400 shadow-[0_12px_35px_rgba(1,16,58,.45)] transition-all duration-300 group-hover:scale-105">
                <Globe2 className="w-8 h-8" />
              </div>
            </div>

            {/* Value */}
            <div className="mt-6">
              <h2 className="text-[42px] leading-none font-extrabold tracking-tight text-white">
                124
              </h2>

              <div className="mt-4 flex items-center gap-2">
                <span className="rounded-full border border-amber-800/40 bg-amber-950/60 px-2.5 py-1 text-xs font-semibold text-amber-400">
                  Global
                </span>

                <span className="text-sm text-zinc-400">{t("dashboard.enterprise_tier", "Enterprise Tier")}</span>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* Grid Row 2: User Info Card & Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* User Information Card */}
        <Card className="lg:col-span-2 border border-white/10 bg-gradient-to-br from-[#101010] via-[#0C0C0C] to-[#050505]">
          <CardHeader className="pb-6 border-b border-white/5">
            <CardTitle className="flex items-center gap-3 text-xl font-bold text-white">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#01103A] border border-[#355ECF]/30">
                <UserCheck className="w-5 h-5 text-[#4A7BFF]" />
              </div>
              {t("dashboard.credentials_title", "Authenticated Session Credentials")}
            </CardTitle>
            <CardDescription>
              {t("dashboard.credentials_desc", "Securely authenticated account information and enterprise access details.")}
            </CardDescription>
          </CardHeader>
          <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm mt-2">
            <div className="p-5 rounded-xl bg-zinc-900/80 border border-white/5 flex flex-col gap-1">
              <span className="text-xs text-zinc-400 flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-zinc-500" /> {t("dashboard.full_name", "Full Name")}
              </span>
              <span className="font-semibold text-white">{user?.fullName}</span>
            </div>

            <div className="p-5 rounded-xl bg-zinc-900/80 border border-white/5 flex flex-col gap-1">
              <span className="text-xs text-zinc-400 flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-zinc-500" /> {t("dashboard.work_email", "Work Email")}
              </span>
              <span className="mt-1 text-base font-bold text-white">
                {user?.email}
              </span>
            </div>

            <div className="p-5 rounded-xl bg-zinc-900/80 border border-white/5 flex flex-col gap-1">
              <span className="text-xs text-zinc-400 flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-zinc-500" /> {t("dashboard.phone_number", "Phone Number")}
              </span>
              <span className="font-semibold text-white">
                {user?.phoneNumber || "+1 (555) 019-2834"}
              </span>
            </div>

            <div className="p-5 rounded-xl bg-zinc-900/80 border border-white/5 flex flex-col gap-1">
              <span className="text-xs text-zinc-400 flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-zinc-500" /> {t("dashboard.role_permissions", "Role & Permissions")}
              </span>
              <div className="flex items-center gap-2 mt-0.5">
                <Badge role={user?.role} size="sm" />
                <span className="text-xs text-zinc-400">Full System Scope</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card className="border border-white/10 bg-gradient-to-br from-[#101010] via-[#0C0C0C] to-[#050505]">
          <CardHeader className="pb-6 border-b border-white/5">
            <CardTitle className="flex items-center gap-3 text-xl font-bold text-white">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#01103A] border border-[#355ECF]/30">
                <PlusCircle className="w-5 h-5 text-[#4A7BFF]" />
              </div>
              {t("dashboard.quick_actions", "Quick Actions")}
            </CardTitle>
            <CardDescription>
              {t("dashboard.quick_actions_desc", "Shortcut core CRM management tasks")}
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-2.5">
            <button
              onClick={() => navigate("/profile/edit")}
              className=" group w-full rounded-2xl border border-white/5 bg-[#151515] p-4 transition-all duration-300 hover:border-[#355ECF]/30 hover:bg-[#1A1A1A] hover:-translate-y-1"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#01103A] border border-[#355ECF]/20">
                    <User className="w-5 h-5 text-[#4A7BFF]" />
                  </div>
                  <p className="text-sm font-semibold text-white group-hover:text-[#4A7BFF] transition-colors">
                    {t("dashboard.update_profile", "Update Profile")}
                  </p>

                  <p className="mt-1 text-xs text-zinc-500">
                    {t("dashboard.update_profile_desc", "Edit your account information")}
                  </p>
                </div>

                <ArrowUpRight className="w-5 h-5 text-zinc-500 group-hover:text-[#4A7BFF] transition-colors" />
              </div>
            </button>

            <button
              onClick={() => navigate("/settings")}
              className=" group w-full rounded-2xl border border-white/5 bg-[#151515] p-4 transition-all duration-300 hover:border-[#355ECF]/30 hover:bg-[#1A1A1A] hover:-translate-y-1"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#01103A] border border-[#355ECF]/20">
                    <Bell className="w-5 h-5 text-[#4A7BFF]" />
                  </div>
                  <p className="text-sm font-semibold text-white group-hover:text-[#4A7BFF] transition-colors">
                    {t("dashboard.manage_notifications", "Notifications")}
                  </p>

                  <p className="mt-1 text-xs text-zinc-500">
                    {t("dashboard.manage_notifications_desc", "Manage email and system alerts")}
                  </p>
                </div>

                <ArrowUpRight className="w-5 h-5 text-zinc-500 group-hover:text-[#4A7BFF] transition-colors" />
              </div>
            </button>

            <button
              onClick={() => setIsPasswordModalOpen(true)}
              className=" group w-full rounded-2xl border border-white/5 bg-[#151515] p-4 transition-all duration-300 hover:border-[#355ECF]/30 hover:bg-[#1A1A1A] hover:-translate-y-1"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#01103A] border border-[#355ECF]/20">
                    <ShieldCheck className="w-5 h-5 text-[#4A7BFF]" />
                  </div>
                  <p className="text-sm font-semibold text-white group-hover:text-[#4A7BFF] transition-colors">
                    {t("dashboard.security", "Security")}
                  </p>

                  <p className="mt-1 text-xs text-zinc-500">
                    {t("dashboard.security_desc", "Password and account security")}
                  </p>
                </div>

                <ArrowUpRight className="w-5 h-5 text-zinc-500 group-hover:text-[#4A7BFF] transition-colors" />
              </div>
            </button>
          </CardContent>
        </Card>
      </div>

      {/* Registered Users Directory (Database Users) - Admin Only */}
      {user?.role === 'Admin' && (
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-emerald-400" />
                  Database Users Directory
                </CardTitle>
                <CardDescription>
                  Live accounts registered in MongoDB database ({dbUsers.length} total users)
                </CardDescription>
              </div>
              <Badge variant="success" size="sm">
                Live Database
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            {loadingUsers ? (
              <div className="py-8 text-center text-xs text-zinc-400">Loading registered users...</div>
            ) : dbUsers.length === 0 ? (
              <div className="py-8 text-center text-xs text-zinc-400">No users found in database.</div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-zinc-300">
                  <thead>
                    <tr className="border-b border-white/10 text-zinc-400 uppercase tracking-wider font-semibold">
                      <th className="pb-3 pr-4">User</th>
                      <th className="pb-3 px-4">Email</th>
                      <th className="pb-3 px-4">Phone</th>
                      <th className="pb-3 px-4">Department</th>
                      <th className="pb-3 px-4">Role</th>
                      <th className="pb-3 pl-4 text-right">Joined Date</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {dbUsers.map((u) => (
                      <tr
                        key={u.id}
                        className="hover:bg-white/[0.02] transition-colors"
                      >
                        <td className="py-3.5 pr-4 font-medium text-white flex items-center gap-3">
                          <Avatar src={u.avatarUrl} name={u.fullName} size="sm" />
                          <span className="font-semibold text-white">{u.fullName}</span>
                        </td>
                        <td className="py-3.5 px-4 text-zinc-300 font-mono">
                          {u.email}
                        </td>
                        <td className="py-3.5 px-4 text-zinc-400">
                          {u.phoneNumber || 'N/A'}
                        </td>
                        <td className="py-3.5 px-4 text-zinc-300">
                          {u.department || 'Operations Management'}
                        </td>
                        <td className="py-3.5 px-4">
                          <Badge role={u.role} size="sm" />
                        </td>
                        <td className="py-3.5 pl-4 text-right font-mono text-zinc-400">
                          {u.createdAt || 'Recent'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Password Modal */}
      <Modal
        isOpen={isPasswordModalOpen}
        onClose={() => setIsPasswordModalOpen(false)}
        title="Change Security Password"
        description="Update your account credential password"
      >
        <form
          onSubmit={handlePasswordChangeSubmit}
          className="flex flex-col gap-4"
        >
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
            <Button
              variant="outline"
              size="sm"
              type="button"
              onClick={() => setIsPasswordModalOpen(false)}
            >
              Cancel
            </Button>
            <Button
              variant="primary"
              size="sm"
              type="submit"
              isLoading={isUpdatingPassword}
            >
              Save New Password
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
