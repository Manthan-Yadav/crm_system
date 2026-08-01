import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../redux/store";
import { toggleSidebar } from "../../redux/uiSlice";
import { logout } from "../../redux/authSlice";
import { Avatar } from "../ui/Avatar";
import { Badge } from "../ui/Badge";
import {
  LayoutDashboard,
  User,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
  ShieldAlert,
  Sliders,
  Sparkles,
} from "lucide-react";
import { useToast } from "../../hooks/useToast";
import { Role } from "../../types";
import { useTranslation } from "../../hooks/useTranslation";

export const Sidebar: React.FC = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { notify } = useToast();
  const { t } = useTranslation();
  const sidebarOpen = useSelector((state: RootState) => state.ui.sidebarOpen);
  const user = useSelector((state: RootState) => state.auth.user);

  const handleLogout = () => {
    dispatch(logout());
    notify("Logged Out", "Your enterprise session has ended safely.", "info");
    navigate("/login");
  };

  const navItems = [
    {
      label: t("nav.dashboard", "Dashboard"),
      path: "/dashboard",
      icon: <LayoutDashboard className="w-[22px] h-[22px]" />,
    },
    {
      label: t("nav.profile", "Profile"),
      path: "/profile",
      icon: <User className="w-[22px] h-[22px]" />,
    },
    {
      label: t("nav.settings", "Settings"),
      path: "/settings",
      icon: <Settings className="w-[22px] h-[22px]" />,
    },
  ];

  return (
    <aside
      className={`
        fixed left-0 top-0 bottom-0 z-40 bg-gradient-to-b from-[#090909] via-[#080808] to-[#060606] border-r border-white/5
        flex flex-col transition-all duration-300 ease-in-out select-none
        ${sidebarOpen ? "w-[280px]" : "w-[88px]"}
      `}
    >
      {/* Brand Header */}
      <div className="h-20 px-4 flex items-center justify-between border-b border-white/[0.08]">
        <div className="flex items-center gap-3 overflow-hidden">
          <div className="w-11 h-11 rounded-2xl bg-[#01103A] flex items-center justify-center shadow-[0_8px_30px_rgba(1,16,58,.45)] border border-white/10">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          {sidebarOpen && (
            <div className="flex flex-col truncate">
              <span className="text-base font-bold tracking-tight text-white flex items-center gap-1.5">
                Apex CRM{" "}
                <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-[#01103A] text-white border border-white/10">
                  CORE
                </span>
              </span>
              <span className="text-[10px] text-zinc-400 font-mono tracking-wider uppercase">
                Enterprise Workspace
              </span>
            </div>
          )}
        </div>

        <button
          onClick={() => dispatch(toggleSidebar())}
          className="p-1.5 rounded-xl text-zinc-400 hover:text-white hover:bg-white/10 transition-colors shrink-0"
          title={sidebarOpen ? "Collapse sidebar" : "Expand sidebar"}
        >
          {sidebarOpen ? (
            <ChevronLeft className="w-4 h-4" />
          ) : (
            <ChevronRight className="w-4 h-4" />
          )}
        </button>
      </div>

      {/* Role Badge Indicator */}
      {sidebarOpen && user && (
        <div className="mx-4 mt-4 p-3 rounded-xl bg-[#181818] border border-white/[0.08] flex items-center justify-between gap-2">
          <div className="flex flex-col">
            <span className="text-[10px] uppercase tracking-wider text-zinc-400 font-medium">
              Current Role
            </span>
            <span className="text-xs font-semibold text-white truncate max-w-[110px]">
              {user.role}
            </span>
            <p className="text-[11px] text-zinc-500 mt-1">Full System Access</p>
          </div>
          <Badge role={user.role} size="sm" />
        </div>
      )}

      {/* Navigation Menu */}
      <nav className="flex-1 px-3 py-4 flex flex-col gap-1.5 overflow-y-auto">
        <div
          className={`px-2 mb-1 text-[11px] font-semibold text-zinc-400 uppercase tracking-wider ${!sidebarOpen && "sr-only"}`}
        >
          Main Navigation
        </div>

        {navItems.map((item) => (
          <NavLink
            to={item.path}
            className={({ isActive }) => `
              relative
              flex items-center gap-3.5 px-3 py-2.5 rounded-xl
              ${
                isActive
                  ? "bg-[#01103A] text-white border border-white/10 shadow-[0_10px_30px_rgba(1,16,58,.45)]"
                  : "text-zinc-400 hover:text-white hover:bg-white/[0.04]"
              }
              ${!sidebarOpen ? "justify-center px-0" : ""}
            `}
          >
            {({ isActive }) => (
              <>
                {isActive && (
                  <div className="absolute left-0 top-2 bottom-2 w-1 rounded-r-full bg-[#4A7BFF]" />
                )}

                <span className="shrink-0">{item.icon}</span>

                {sidebarOpen && <span>{item.label}</span>}
              </>
            )}
          </NavLink>
        ))}

      </nav>

      {/* Demo Quick Role Switcher */}


      {/* User Footer & Logout */}
      <div className="p-3 border-t border-white/[0.08] flex flex-col gap-2">
        {user && sidebarOpen && (
          <div
            onClick={() => navigate("/profile")}
            className="flex items-center gap-3 p-3 rounded-2xl hover:bg-white/[0.03] hover:-translate-y-0.5 transition-all duration-300 cursor-pointer group"
          >
            <Avatar
              src={user.avatarUrl}
              name={user.fullName}
              size="sm"
              status="online"
            />
            <div className="flex flex-col truncate min-w-0">
              <span className="text-xs font-semibold text-white truncate group-hover:text-white transition-colors">
                {user.fullName}
              </span>
              <span className="text-[11px] text-zinc-400 truncate">
                {user.email}
              </span>
            </div>
          </div>
        )}

        <button
          onClick={handleLogout}
          className={`
            flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-red-400 hover:bg-red-950/40 hover:text-red-300 transition-all duration-200
            ${!sidebarOpen ? "justify-center px-0" : ""}
          `}
          title="Sign out of Apex CRM"
        >
          <LogOut className="w-5 h-5 shrink-0" />
          {sidebarOpen && <span>{t("nav.logout", "Logout")}</span>}
        </button>
      </div>
    </aside>
  );
};
