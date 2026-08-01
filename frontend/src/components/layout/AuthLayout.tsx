import React from "react";
import { motion } from "motion/react";
import { Sparkles, Shield, Lock, CheckCircle } from "lucide-react";
import { DEMO_USERS } from "../../services/api";
import { Role } from "../../types";

export interface AuthLayoutProps {
  children: React.ReactNode;
  title: string;
  subtitle: string;
  onQuickFillDemo?: (email: string, role: Role) => void;
}

export const AuthLayout: React.FC<AuthLayoutProps> = ({
  children,
  title,
  subtitle,
  onQuickFillDemo,
}) => {
  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col justify-between relative overflow-hidden select-none">
      {/* Premium Background Glow */}
      <div className="absolute -top-56 -left-56 h-[500px] w-[500px] rounded-full bg-[#01103A]/40 blur-[150px] pointer-events-none" />

      <div className="absolute -bottom-56 -right-56 h-[500px] w-[500px] rounded-full bg-[#01103A]/30 blur-[170px] pointer-events-none" />

      <div className="absolute left-1/2 top-1/2 h-[320px] w-[320px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#01103A]/10 blur-[120px] pointer-events-none" />

      {/* Grid Background */}

      <div
        className="absolute inset-0 opacity-[0.06] pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(to right, white 1px, transparent 1px),
            linear-gradient(to bottom, white 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />
      {/* Header Bar */}
      <header className="p-6 relative z-10 flex items-center justify-between max-w-7xl mx-auto w-full">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#01103A] flex items-center justify-center shadow-lg shadow-[#01103A]/40 border border-white/10">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div className="flex flex-col">
            <span className="text-lg font-bold tracking-tight text-white flex items-center gap-1.5">
              APEX{" "}
              <span className="text-xs font-semibold px-2 py-0.5 rounded-md bg-[#01103A] text-white border border-white/10">
                CRM CORE
              </span>
            </span>
            <span className="text-[10px] text-zinc-500 font-mono tracking-widest uppercase">
              Authentication System
            </span>
          </div>
        </div>

        <div className="hidden sm:flex items-center gap-2 text-xs text-zinc-400 bg-[#181818] px-3.5 py-1.5 rounded-full border border-white/10">
          <Shield className="w-3.5 h-3.5 text-white" />
          <span>SOC2 Type II Certified</span>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 grid lg:grid-cols-2 items-center max-w-7xl mx-auto w-full px-6 lg:px-10 relative z-10">
        {/* Left Side */}
        <div className="hidden lg:flex flex-col justify-center pr-20">
          <h1 className="text-6xl font-bold leading-tight">
            Welcome to
            <br />
            <span className="text-white">Apex CRM</span>
          </h1>

          <p className="mt-6 text-zinc-400 text-lg leading-8">
            A secure CRM platform designed to manage customers, teams,
            authentication and business workflows from one modern dashboard.
          </p>

          <div className="mt-12 space-y-5">
            <div className="flex items-center gap-3">
              <CheckCircle className="w-5 h-5 text-blue-500" />
              <span>Secure Authentication</span>
            </div>

            <div className="flex items-center gap-3">
              <CheckCircle className="w-5 h-5 text-blue-500" />
              <span>Role Based Access</span>
            </div>

            <div className="flex items-center gap-3">
              <CheckCircle className="w-5 h-5 text-blue-500" />
              <span>Customer Management</span>
            </div>

            <div className="flex items-center gap-3">
              <CheckCircle className="w-5 h-5 text-blue-500" />
              <span>Enterprise Security</span>
            </div>
          </div>
          {/* System Status Card */}

          <div className="mt-12 max-w-md">
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-xl p-6">
              <h3 className="text-sm font-semibold tracking-wider uppercase text-zinc-400 mb-5">
                System Status
              </h3>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-zinc-300">Authentication</span>

                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full animate-pulse bg-[#4A7BFF]"></span>
                    <span className="text-sm text-[#4A7BFF]">Online</span>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-zinc-300">Database</span>

                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full animate-pulse bg-[#4A7BFF]"></span>
                    <span className="text-sm text-[#4A7BFF]">Connected</span>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-zinc-300">API Services</span>

                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full animate-pulse bg-[#4A7BFF]"></span>
                    <span className="text-sm text-[#4A7BFF]">Running</span>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-zinc-300">Security</span>

                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full animate-pulse bg-[#4A7BFF]"></span>
                    <span className="text-sm text-[#4A7BFF]">Protected</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
          className="w-full max-w-lg mx-auto"
        >
          <div className="relative overflow-hidden rounded-3xl border border-white/5 bg-white/[0.04] backdrop-blur-2xl shadow-[0_35px_120px_rgba(0,0,0,.65)] hover:shadow-[0_40px_140px_rgba(0,0,0,.75)] transition-all duration-500 p-12">
            {/* Blue Glow */}
            <div className="absolute -top-24 -right-24 w-56 h-56 rounded-full bg-[#01103A]/40 blur-[100px] -z-10" />
            <div className="text-center mb-8">
              <h2 className="text-4xl font-bold tracking-tight text-white">
                {title}
              </h2>

              <p className="mt-3 text-base leading-7 text-zinc-400">
                {subtitle}
              </p>
              <div className="w-20 h-[2px] bg-[#01103A] mx-auto mt-6 rounded-full" />
            </div>

            {children}


          </div>
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="p-6 relative z-10 text-center text-xs text-zinc-500 flex flex-col sm:flex-row items-center justify-between gap-3 max-w-7xl mx-auto w-full">
        <p>© 2026 Apex CRM Core Inc. All rights reserved.</p>
        <div className="flex items-center gap-4 text-zinc-400">
          <span className="hover:text-white cursor-pointer transition-colors">
            Privacy Policy
          </span>
          <span>•</span>
          <span className="hover:text-white cursor-pointer transition-colors">
            Terms of Service
          </span>
          <span>•</span>
          <span className="hover:text-white cursor-pointer transition-colors">
            Security Center
          </span>
        </div>
      </footer>
    </div>
  );
};
