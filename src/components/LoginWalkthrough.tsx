import React from 'react';
import {
  ArrowRight,
  Bell,
  CheckCircle2,
  Eye,
  GraduationCap,
  KeyRound,
  Lock,
  ShieldCheck,
} from 'lucide-react';

/**
 * Step-by-step realistic phone screenshots matching the actual ATC Portal mobile app UI.
 */
export const LoginWalkthrough: React.FC = () => {
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
      {/* STEP 1: LoginScreen replica */}
      <div className="flex flex-col">
        <div className="mb-3 flex items-center gap-2.5">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--md-primary)] text-xs font-black text-[var(--md-on-primary)]">
            1
          </span>
          <div>
            <p className="text-sm font-extrabold">Enter Phone / Student ID &amp; PIN</p>
            <p className="text-[11px] text-[var(--md-on-surface-muted)]">
              Use the details shared by the center
            </p>
          </div>
        </div>

        <div className="flex-1 rounded-[30px] border border-[#323443] bg-[#1A1B23] p-4 shadow-xl text-[#F8F8FA] overflow-hidden relative">
          <div className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-[#8E7CF0]/20 blur-2xl" />
          <div className="pointer-events-none absolute -left-8 bottom-4 h-24 w-24 rounded-full bg-[#FCD574]/15 blur-2xl" />

          {/* Status bar mock */}
          <div className="mb-3 flex items-center justify-between px-1 text-[10px] font-semibold text-[#C4C6D6]">
            <span>9:30</span>
            <span>LTE · 85%</span>
          </div>

          {/* Brand hero matching LoginScreen.tsx */}
          <div className="relative flex flex-col items-center text-center pt-1 pb-4">
            <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#8E7CF0] text-[#15161E] shadow-lg">
              <GraduationCap className="h-6 w-6" />
            </div>
            <p className="text-[8px] font-extrabold uppercase tracking-[0.2em] text-[#FCD574]">
              Aravind Tuition Center
            </p>
            <p className="mt-0.5 text-lg font-black tracking-tight text-white">ATC Portal</p>
          </div>

          {/* Bottom sheet matching LoginScreen.tsx */}
          <div className="relative rounded-2xl border border-[#323443] bg-[#23242E] p-4 space-y-2.5">
            <div>
              <p className="text-xs font-extrabold text-white">Sign in to continue</p>
              <p className="mt-0.5 text-[9.5px] leading-snug text-[#888B9F]">
                Use your registered phone number (or Student ID) and password.
              </p>
            </div>

            <div>
              <p className="mb-1 text-[9px] font-semibold text-[#C4C6D6]">
                Phone Number or Student ID
              </p>
              <div className="rounded-xl border border-[#3C3F51] bg-[#14151C] px-3 py-2 text-[10px] text-[#888B9F]">
                ATC101 or Phone
              </div>
            </div>

            <div>
              <p className="mb-1 text-[9px] font-semibold text-[#C4C6D6]">Password</p>
              <div className="flex items-center justify-between rounded-xl border border-[#3C3F51] bg-[#14151C] px-3 py-2 text-[10px] text-[#888B9F]">
                <span>•••• (4-digit PIN)</span>
                <Eye className="h-3 w-3 opacity-70" />
              </div>
            </div>

            <div className="mt-2 flex items-center justify-center gap-1.5 rounded-xl bg-[#8E7CF0] py-2 text-[10.5px] font-extrabold text-[#15161E]">
              <ArrowRight className="h-3 w-3" />
              Sign In
            </div>

            <div className="flex items-center gap-1.5 pt-1 text-[8.5px] text-[#888B9F]">
              <ShieldCheck className="h-3 w-3 shrink-0 text-[#8E7CF0]" />
              <span>Forgot password or switched phones? Contact ATC.</span>
            </div>
          </div>
        </div>
      </div>

      {/* STEP 2: First-time Create Password replica */}
      <div className="flex flex-col">
        <div className="mb-3 flex items-center gap-2.5">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--md-primary)] text-xs font-black text-[var(--md-on-primary)]">
            2
          </span>
          <div>
            <p className="text-sm font-extrabold">Create Your Password</p>
            <p className="text-[11px] text-[var(--md-on-surface-muted)]">
              First-time setup locks your account safely
            </p>
          </div>
        </div>

        <div className="flex-1 rounded-[30px] border border-[#323443] bg-[#1A1B23] p-4 shadow-xl text-[#F8F8FA] overflow-hidden relative flex flex-col justify-between">
          <div className="pointer-events-none absolute -left-10 top-6 h-24 w-24 rounded-full bg-[#8AC985]/15 blur-2xl" />

          <div className="flex items-center justify-between px-1 text-[10px] font-semibold text-[#C4C6D6]">
            <span>9:31</span>
            <span>LTE · 85%</span>
          </div>

          <div className="relative my-auto rounded-2xl border border-[#323443] bg-[#23242E] p-4 space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#2E2A4A] text-[#A99BF9]">
                <KeyRound className="h-4 w-4" />
              </div>
              <div>
                <p className="text-xs font-extrabold text-white">Create Your Password</p>
                <p className="text-[9.5px] text-[#888B9F]">Minimum 6 characters required</p>
              </div>
            </div>

            <div>
              <p className="mb-1 text-[9px] font-semibold text-[#C4C6D6]">New Password</p>
              <div className="flex items-center justify-between rounded-xl border border-[#8E7CF0] bg-[#14151C] px-3 py-2 text-[10px] text-white">
                <span>••••••••</span>
                <Eye className="h-3 w-3 text-[#888B9F]" />
              </div>
            </div>

            <div>
              <p className="mb-1 text-[9px] font-semibold text-[#C4C6D6]">Confirm Password</p>
              <div className="flex items-center justify-between rounded-xl border border-[#3C3F51] bg-[#14151C] px-3 py-2 text-[10px] text-white">
                <span>••••••••</span>
                <Eye className="h-3 w-3 text-[#888B9F]" />
              </div>
            </div>

            <div className="flex items-center justify-center gap-1.5 rounded-xl bg-[#8AC985] py-2 text-[10.5px] font-extrabold text-[#15161E]">
              <Lock className="h-3 w-3" />
              Save &amp; Continue
            </div>

            <p className="text-center text-[8.5px] text-[#888B9F]">
              Your account stays signed in securely on this phone.
            </p>
          </div>

          <div className="h-2" />
        </div>
      </div>

      {/* STEP 3: Allow Alerts & Receive Live Popup Banners */}
      <div className="flex flex-col">
        <div className="mb-3 flex items-center gap-2.5">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--md-primary)] text-xs font-black text-[var(--md-on-primary)]">
            3
          </span>
          <div>
            <p className="text-sm font-extrabold">Allow Notifications</p>
            <p className="text-[11px] text-[var(--md-on-surface-muted)]">
              Get instant WhatsApp-style alert banners
            </p>
          </div>
        </div>

        <div className="flex-1 rounded-[30px] border border-[#323443] bg-[#1A1B23] p-4 shadow-xl text-[#F8F8FA] overflow-hidden relative flex flex-col justify-between">
          <div className="pointer-events-none absolute right-0 top-10 h-28 w-28 rounded-full bg-[#FFAEC6]/15 blur-2xl" />

          <div className="flex items-center justify-between px-1 text-[10px] font-semibold text-[#C4C6D6]">
            <span>4:32 PM</span>
            <span>5G · 82%</span>
          </div>

          <div className="my-auto space-y-3">
            {/* Popup notification banner preview */}
            <div className="rounded-2xl border border-[#3C3F51] bg-[#2C2D3A]/95 p-3 shadow-2xl">
              <div className="flex items-start gap-2.5">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#23242E] p-1 border border-[#43465A]">
                  <img src="/logo.png" alt="ATC" className="h-full w-full scale-110 object-contain" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between">
                    <p className="text-[10.5px] font-extrabold text-white">Present — Evening Class</p>
                    <span className="text-[8.5px] text-[#888B9F]">Just now</span>
                  </div>
                  <p className="mt-0.5 text-[9.5px] leading-snug text-[#C4C6D6]">
                    Aravind Tuition Center: Your child reached the Evening class at 4:32 PM.
                  </p>
                </div>
              </div>
            </div>

            {/* Android 13+ Allow prompt */}
            <div className="rounded-2xl border border-[#323443] bg-[#23242E] p-4 text-center space-y-2.5">
              <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-[#2E2A4A] text-[#A99BF9]">
                <Bell className="h-5 w-5" />
              </div>
              <p className="text-[11px] font-bold text-white">
                Allow <span className="text-[#A99BF9]">ATC Portal</span> to send notifications?
              </p>
              <div className="grid grid-cols-2 gap-2 pt-1">
                <div className="rounded-full bg-[#2C2D3A] py-1.5 text-[10px] font-semibold text-[#C4C6D6]">
                  Don&apos;t allow
                </div>
                <div className="rounded-full bg-[#8E7CF0] py-1.5 text-[10px] font-extrabold text-[#15161E]">
                  Allow
                </div>
              </div>
            </div>

            <div className="flex items-center justify-center gap-1.5 text-[9.5px] font-semibold text-[#8AC985]">
              <CheckCircle2 className="h-3.5 w-3.5" />
              <span>You&apos;re all set — stays logged in!</span>
            </div>
          </div>

          <div className="h-2" />
        </div>
      </div>
    </div>
  );
};
