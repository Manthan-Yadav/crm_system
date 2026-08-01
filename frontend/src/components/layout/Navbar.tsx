import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../redux/store";
import { toggleSidebar, toggleNotifications } from "../../redux/uiSlice";
import { logout } from "../../redux/authSlice";
import { Breadcrumb } from "../common/Breadcrumb";
import { Avatar } from "../ui/Avatar";
import { Dropdown } from "../ui/Dropdown";
import { Badge } from "../ui/Badge";
import {
  Menu,
  Bell,
  Search,
  ChevronDown,
  User,
  Settings,
  LogOut,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useToast } from "../../hooks/useToast";
import { useTranslation } from "../../hooks/useTranslation";

export const Navbar: React.FC = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { notify } = useToast();
  const { t } = useTranslation();
  const user = useSelector((state: RootState) => state.auth.user);
  const notificationsEnabled = useSelector(
    (state: RootState) => state.ui.notificationsEnabled,
  );
  const [showNotificationDrawer, setShowNotificationDrawer] = useState(false);

  const handleLogout = () => {
    dispatch(logout());
    notify("Logged Out", "Session ended.", "info");
    navigate("/login");
  };

  const dropdownItems = [
    {
      id: "profile",
      label: t("nav.my_profile", "My Profile"),
      icon: <User className="w-4 h-4 text-blue-400" />,
      onClick: () => navigate("/profile"),
    },
    {
      id: "edit_profile",
      label: t("nav.edit_settings", "Edit Settings"),
      icon: <Settings className="w-4 h-4 text-zinc-400" />,
      onClick: () => navigate("/profile/edit"),
    },
    {
      id: "sys_settings",
      label: t("nav.sys_settings", "System Settings"),
      icon: <Settings className="w-4 h-4 text-zinc-400" />,
      onClick: () => navigate("/settings"),
      divider: true,
    },
    {
      id: "logout",
      label: t("nav.logout", "Sign Out"),
      icon: <LogOut className="w-4 h-4 text-red-400" />,
      danger: true,
      onClick: handleLogout,
    },
  ];

  return (
    <header className="sticky top-0 z-30 h-20 bg-[#111111]/90 backdrop-blur-xl border-b border-white/[0.08] px-8 flex items-center justify-between gap-4">
      {/* Left: Sidebar Toggle & Breadcrumb */}
      <div className="flex items-center gap-3 min-w-0">
        <button
          onClick={() => dispatch(toggleSidebar())}
          className="p-2 rounded-xl text-zinc-400 hover:text-white hover:bg-white/10 transition-colors focus:outline-none"
          title="Toggle Sidebar"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="hidden sm:block truncate">
          <Breadcrumb />
        </div>
      </div>

      {/* Center: Search Bar */}
      <div className="hidden md:flex items-center flex-1 max-w-xl mx-4 relative">
        <Search className="w-4 h-4 text-zinc-500 absolute left-3.5 pointer-events-none" />
        <input
          type="text"
          placeholder={t('nav.search_placeholder', 'Search CRM deals, leads, team members...')}
          className="w-full bg-[#181818] text-xs text-white pl-10 pr-4 py-3 rounded-2xl border border-white/10 focus:outline-none focus:border-blue-500/80 transition-all placeholder:text-zinc-500"
        />
      </div>

      {/* Right: Actions & User Menu */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* System Health Pill */}
        <div className="hidden lg:flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-950/40 border border-emerald-800/40 text-emerald-300 text-xs font-medium">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
          <span>{t('nav.ssl_encrypted', 'SSL 256-bit Encrypted')}</span>
        </div>

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => {
              dispatch(toggleNotifications());
              setShowNotificationDrawer(!showNotificationDrawer);
            }}
            className="relative p-3 rounded-2xl bg-[#181818] border border-white/10 text-zinc-400 hover:text-white hover:border-[#355ECF]/40 hover:bg-[#1D1D1D] transition-all duration-300 focus:outline-none"
            title="Notifications"
          >
            <Bell className="w-[22px] h-[22px]" />
            {notificationsEnabled && (
              <span className="absolute top-2.5 right-2.5 h-2.5 w-2.5 rounded-full bg-[#4A7BFF] ring-[3px] ring-[#111111] animate-pulse" />
            )}
          </button>

          {/* Quick Notification Drawer */}
          {showNotificationDrawer && (
            <div className="absolute right-0 mt-4 w-[360px] rounded-3xl bg-[#151515] border border-white/10 shadow-[0_30px_80px_rgba(0,0,0,.65)] backdrop-blur-2xl p-5 z-50 text-white">
              <div className="flex items-center justify-between pb-3 border-b border-white/10 mb-3">
                <h4 className="text-base font-bold text-white">
                  System Notifications
                </h4>
                <span className="text-[10px] bg-blue-950 text-blue-300 px-2 py-0.5 rounded-full border border-blue-800/40">
                  2 unread
                </span>
              </div>
              <div className="flex flex-col gap-2.5 text-xs">
                <div className="p-2.5 rounded-xl bg-zinc-900/80 border border-white/5 flex gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-zinc-200">New Deal Closed</p>
                    <p className="text-zinc-400 text-[11px] mt-0.5">
                      $48,000 Acme Corp Contract approved by Elena.
                    </p>
                    <span className="text-[10px] text-zinc-500 mt-1 block">
                      12 mins ago
                    </span>
                  </div>
                </div>
                <div className="p-2.5 rounded-xl bg-zinc-900/80 border border-white/5 flex gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-zinc-200">
                      Security Login Alert
                    </p>
                    <p className="text-zinc-400 text-[11px] mt-0.5">
                      Successful login from MacOS Chrome (192.168.1.45).
                    </p>
                    <span className="text-[10px] text-zinc-500 mt-1 block">
                      1 hour ago
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* User Profile Dropdown */}
        {user && (
          <Dropdown
            trigger={
              <div className=" flex items-center gap-3 px-3 py-2 rounded-2xl border border-white/10 bg-[#181818] hover:border-[#355ECF]/40 hover:bg-[#1D1D1D] transition-all duration-300 cursor-pointer">
                <Avatar
                  src={user.avatarUrl}
                  name={user.fullName}
                  size="md"
                  status="online"
                />
                <div className="hidden xl:flex flex-col text-left">
                  <span className="text-sm font-semibold text-white">
                    {user.fullName}
                  </span>
                  <span className="text-xs text-zinc-500">{user.role}</span>
                </div>
                <ChevronDown className="w-4 h-4 text-zinc-500 ml-2" />
              </div>
            }
            items={dropdownItems}
          />
        )}
      </div>
    </header>
  );
};
