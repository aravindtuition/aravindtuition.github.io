import React, { useState } from 'react';
import {
  Bell,
  BookOpen,
  Calendar,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  FileText,
  Home,
  KeyRound,
  LogOut,
  Palette,
  Receipt,
  Settings,
  Trophy,
  Users,
} from 'lucide-react';

export type AppTab = 'home' | 'attendance' | 'payments' | 'marks' | 'notes' | 'settings';

export const TAB_ITEMS: { id: AppTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'attendance', label: 'Attendance', icon: CheckCircle2 },
  { id: 'payments', label: 'Payments', icon: Receipt },
  { id: 'marks', label: 'Marks', icon: Trophy },
  { id: 'notes', label: 'Notes', icon: FileText },
  { id: 'settings', label: 'Settings', icon: Settings },
];

const HEADER_TITLE: Record<AppTab, string> = {
  home: 'ATC Portal',
  attendance: 'Attendance',
  payments: 'Payments',
  marks: 'Marks',
  notes: 'Study Notes',
  settings: 'Settings',
};

export const TAB_DESCRIPTIONS: Record<
  AppTab,
  {
    badge: string;
    title: string;
    desc: string;
    points: string[];
  }
> = {
  home: {
    badge: 'Home Dashboard',
    title: 'Everything at a glance',
    desc: 'Open the app to see today’s Morning and Evening timings, any schedule changes, and one-tap shortcuts to attendance, payments, marks, and notes.',
    points: [
      'Live On Time, Rescheduled & Cancelled banners',
      'Instant switching between enrolled siblings',
      'One-tap access to every parent feature',
    ],
  },
  attendance: {
    badge: 'Attendance Tracking',
    title: 'Daily check-in & monthly calendar',
    desc: 'Know the moment your child reaches class or misses a session, with a clean color-coded calendar for the full month.',
    points: [
      'Instant Present / Absent popup notification',
      'Today’s status for every child in one card',
      'Clear monthly summary of Present & Absent days',
    ],
  },
  payments: {
    badge: 'Fee Transparency',
    title: 'Clear dues & instant receipts',
    desc: 'Never miss a fee due date or lose track of a payment. View pending fees, advance/yearly coverage, and confirmed receipts right inside the app.',
    points: [
      'Instant receipt alert once payment is logged',
      'Supports monthly & yearly/advance fee plans',
      'Last 6 months of paid receipts always visible',
    ],
  },
  marks: {
    badge: 'Test Results',
    title: 'Private scores & class progress',
    desc: 'Track how your child is performing in every unit and model test with quick comparison against class averages — without exposing anyone else’s details.',
    points: [
      'Published scores pushed right to your phone',
      'Shows only Class Avg, High & Low numbers',
      'Instant alert if any mark is corrected or updated',
    ],
  },
  notes: {
    badge: 'Study Materials',
    title: 'Organized notes & revision sheets',
    desc: 'Formula sheets, key takeaways, and exam prep PDFs shared straight to your child’s class so nothing gets lost in busy chat groups.',
    points: [
      'Delivered directly to the right class or batch',
      'Smooth two-finger pinch zoom for easy reading',
      'Clean, clutter-free library ready before exams',
    ],
  },
  settings: {
    badge: 'Simple Controls',
    title: 'Clean, fuss-free parent settings',
    desc: 'No confusing menus — just pick your preferred theme, update your password anytime, and stay comfortably signed in.',
    points: [
      'Light, Dark & System automatic appearance',
      'Change your password securely anytime',
      'Stays logged in until you tap Sign Out',
    ],
  },
};

/**
 * Interactive replica matching the EXACT ATC Portal Android app with fixed uniform height across all 6 tabs.
 */
export const PortalPreview: React.FC<{
  tab: AppTab;
  onTabChange: (tab: AppTab) => void;
}> = ({ tab, onTabChange }) => {
  const [childIdx, setChildIdx] = useState<0 | 1>(0);

  const childName = childIdx === 0 ? 'Student 1' : 'Student 2';
  const childClass = childIdx === 0 ? 'Class 10th' : 'Class 9th';

  const SiblingSwitcher = () => (
    <div className="mb-3">
      <div className="mb-1.5 flex items-center gap-1.5 text-[9.5px] font-extrabold uppercase tracking-wider text-[#A99BF9]">
        <Users className="h-3 w-3" />
        <span>Select Student (2)</span>
      </div>
      <div className="grid grid-cols-2 gap-2">
        {[
          { idx: 0 as const, name: 'Student 1', cls: 'Class 10th' },
          { idx: 1 as const, name: 'Student 2', cls: 'Class 9th' },
        ].map((c) => {
          const active = childIdx === c.idx;
          return (
            <button
              key={c.idx}
              type="button"
              onClick={() => setChildIdx(c.idx)}
              className={`rounded-xl border px-3 py-2 text-left transition ${
                active
                  ? 'border-[#8E7CF0] bg-[#2E2A4A]'
                  : 'border-[#323443] bg-[#23242E] opacity-80 hover:opacity-100'
              }`}
            >
              <p className="text-[11px] font-extrabold text-white">{c.name}</p>
              <p className="text-[9.5px] text-[#888B9F]">{c.cls}</p>
            </button>
          );
        })}
      </div>
    </div>
  );

  return (
    <div className="relative mx-auto w-full max-w-[390px]">
      {/* Subtle pastel ambient glow */}
      <div className="pointer-events-none absolute -inset-5 rounded-[48px] bg-gradient-to-br from-[#8E7CF0]/20 via-[#8AC985]/12 to-[#FCD574]/18 blur-2xl" />

      {/* Real dark mobile frame matching ATC Portal — FIXED UNIFORM HEIGHT */}
      <div className="relative flex flex-col overflow-hidden rounded-[36px] border-2 border-[#323443] bg-[#1A1B23] text-[#F8F8FA] shadow-2xl">
        {/* Android Status Bar */}
        <div className="flex shrink-0 items-center justify-between px-5 pt-3 pb-1.5 text-[10px] font-semibold text-[#C4C6D6]">
          <span>4:56</span>
          <div className="h-3.5 w-16 rounded-full bg-[#111218]" />
          <span>5G · 81%</span>
        </div>

        {/* App Header Bar */}
        <div className="flex h-[60px] shrink-0 items-center justify-between border-b border-[#2B2D3A] px-4">
          <div>
            <p className="text-base font-extrabold tracking-tight text-white">
              {HEADER_TITLE[tab]}
            </p>
            {tab === 'home' ? (
              <p className="text-[10px] text-[#888B9F]">Aravind Tuition Center</p>
            ) : null}
          </div>
          <div className="relative flex h-9 w-9 items-center justify-center rounded-full border border-[#323443] bg-[#23242E]">
            <Bell className="h-4 w-4 text-white" />
            <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#FFAEC6] px-1 text-[9px] font-black text-[#15161E]">
              3
            </span>
          </div>
        </div>

        {/* Fixed-Height Screen Body — identical phone height across ALL 6 tabs */}
        <div className="h-[465px] overflow-y-auto p-4">
          {tab === 'home' && (
            <div className="space-y-3">
              <SiblingSwitcher />

              <div className="rounded-2xl border border-[#323443] bg-[#23242E] p-3.5">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#FCD574]">
                    Today&apos;s Session
                  </span>
                  <span className="rounded-full border border-[#3C5C3D] bg-[#203122] px-2 py-0.5 text-[9.5px] font-bold text-[#8AC985]">
                    On Time
                  </span>
                </div>
                <p className="mt-1.5 text-sm font-extrabold text-white">
                  {childName} · {childClass}
                </p>
                <p className="mt-0.5 text-[11px] text-[#C4C6D6]">
                  Morning: 5:00 AM – 7:00 AM · Evening: 4:30 PM – 7:45 PM
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => onTabChange('attendance')}
                  className="rounded-2xl bg-[#8AC985] p-3.5 text-left text-[#15161E] transition hover:opacity-95"
                >
                  <CheckCircle2 className="mb-2 h-4 w-4 opacity-80" />
                  <p className="text-xs font-black">Attendance</p>
                  <p className="text-[10px] font-semibold opacity-75">Monthly Calendar</p>
                </button>
                <button
                  type="button"
                  onClick={() => onTabChange('payments')}
                  className="rounded-2xl bg-[#FCD574] p-3.5 text-left text-[#15161E] transition hover:opacity-95"
                >
                  <Receipt className="mb-2 h-4 w-4 opacity-80" />
                  <p className="text-xs font-black">Payments</p>
                  <p className="text-[10px] font-semibold opacity-75">Dues &amp; Receipts</p>
                </button>
                <button
                  type="button"
                  onClick={() => onTabChange('marks')}
                  className="rounded-2xl bg-[#8E7CF0] p-3.5 text-left text-[#15161E] transition hover:opacity-95"
                >
                  <Trophy className="mb-2 h-4 w-4 opacity-80" />
                  <p className="text-xs font-black">Marks</p>
                  <p className="text-[10px] font-semibold opacity-75">Test Scores</p>
                </button>
                <button
                  type="button"
                  onClick={() => onTabChange('notes')}
                  className="rounded-2xl bg-[#FFAEC6] p-3.5 text-left text-[#15161E] transition hover:opacity-95"
                >
                  <FileText className="mb-2 h-4 w-4 opacity-80" />
                  <p className="text-xs font-black">Study Notes</p>
                  <p className="text-[10px] font-semibold opacity-75">Revision PDFs</p>
                </button>
              </div>
            </div>
          )}

          {tab === 'attendance' && (
            <div className="space-y-3">
              <SiblingSwitcher />

              <div className="rounded-2xl border border-[#323443] bg-[#23242E] p-3.5">
                <p className="text-[11px] font-extrabold text-white">Today — All Students</p>
                <div className="mt-2.5 divide-y divide-[#323443]">
                  <div className="flex items-center justify-between pb-2">
                    <div>
                      <p className="text-[11px] font-bold text-[#A99BF9]">Student 1 · Class 10th</p>
                      <p className="text-[10px] text-[#C4C6D6]">Morning</p>
                    </div>
                    <span className="rounded-full border border-[#3C5C3D] bg-[#203122] px-2.5 py-0.5 text-[10px] font-bold text-[#8AC985]">
                      Present
                    </span>
                  </div>
                  <div className="flex items-center justify-between pt-2">
                    <div>
                      <p className="text-[11px] font-bold text-[#A99BF9]">Student 2 · Class 9th</p>
                      <p className="text-[10px] text-[#C4C6D6]">Morning</p>
                    </div>
                    <span className="rounded-full border border-[#703D4F] bg-[#3A232B] px-2.5 py-0.5 text-[10px] font-bold text-[#FFAEC6]">
                      Absent
                    </span>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-[#323443] bg-[#23242E] p-3.5">
                <p className="text-center text-[10.5px] font-bold text-[#A99BF9]">
                  {childName}&apos;s Monthly Calendar
                </p>
                <div className="mt-1.5 flex items-center justify-between text-xs font-extrabold text-white">
                  <ChevronLeft className="h-4 w-4 text-[#A99BF9]" />
                  <span>December</span>
                  <ChevronRight className="h-4 w-4 text-[#A99BF9]" />
                </div>
                <div className="mt-2 flex justify-center gap-2">
                  <span className="rounded-full border border-[#3C5C3D] bg-[#203122] px-2.5 py-0.5 text-[9.5px] font-bold text-[#8AC985]">
                    Present: 18
                  </span>
                  <span className="rounded-full border border-[#703D4F] bg-[#3A232B] px-2.5 py-0.5 text-[9.5px] font-bold text-[#FFAEC6]">
                    Absent: 1
                  </span>
                </div>
                <div className="mt-2.5 grid grid-cols-7 gap-1 text-center text-[9.5px]">
                  {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => (
                    <span key={i} className="font-bold text-[#888B9F]">
                      {d}
                    </span>
                  ))}
                  {['', '', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'].map(
                    (d, i) => (
                      <span
                        key={i}
                        className={`flex h-7 items-center justify-center rounded-full font-bold ${
                          d === '4' || d === '8' || d === '10'
                            ? 'bg-[#203122] text-[#8AC985]'
                            : d === '9'
                            ? 'bg-[#3A232B] text-[#FFAEC6]'
                            : d === '11'
                            ? 'border border-[#8E7CF0] text-white'
                            : 'text-[#C4C6D6]'
                        }`}
                      >
                        {d}
                      </span>
                    )
                  )}
                </div>
              </div>
            </div>
          )}

          {tab === 'payments' && (
            <div className="space-y-3">
              <SiblingSwitcher />

              <div className="rounded-2xl border border-[#3C5C3D] bg-[#203122] p-3.5">
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#8AC985]">
                  Paid Receipt Confirmed
                </p>
                <p className="mt-1 text-xs font-extrabold text-white">
                  {childName} — Monthly Tuition
                </p>
                <p className="mt-0.5 text-[10px] text-[#C4C6D6]">
                  Cash / UPI receipt logged with instant notification alert.
                </p>
              </div>

              <div className="rounded-2xl border border-[#323443] bg-[#23242E] p-3.5 space-y-2">
                <p className="text-xs font-extrabold text-white">Payment History (6 Months)</p>
                {['Latest Cycle', 'Previous Cycle', 'Two Months Ago'].map((row) => (
                  <div
                    key={row}
                    className="flex items-center justify-between rounded-xl bg-[#2A2B37] px-3 py-2.5"
                  >
                    <div>
                      <p className="text-[11px] font-bold text-white">{row}</p>
                      <p className="text-[9.5px] text-[#888B9F]">{childClass}</p>
                    </div>
                    <span className="rounded-full border border-[#3C5C3D] bg-[#203122] px-2 py-0.5 text-[9.5px] font-bold text-[#8AC985]">
                      PAID
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'marks' && (
            <div className="space-y-3">
              <SiblingSwitcher />

              <div className="rounded-2xl border border-[#323443] bg-[#23242E] p-4">
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-[#2E2A4A] px-2.5 py-0.5 text-[9.5px] font-bold text-[#A99BF9]">
                    Unit Test
                  </span>
                  <span className="text-[9.5px] text-[#888B9F]">Sample View</span>
                </div>
                <p className="mt-2 text-sm font-extrabold text-white">Mathematics</p>
                <p className="tabular-nums mt-1 text-2xl font-black text-[#8E7CF0]">
                  44 <span className="text-xs font-bold text-[#888B9F]">/ 50</span>
                </p>
                <div className="mt-3 grid grid-cols-3 gap-2 text-center">
                  <div className="rounded-xl bg-[#2E2A4A] py-2">
                    <p className="text-[8.5px] font-bold uppercase text-[#888B9F]">Avg</p>
                    <p className="tabular-nums text-xs font-extrabold text-[#A99BF9]">36.4</p>
                  </div>
                  <div className="rounded-xl bg-[#203122] py-2">
                    <p className="text-[8.5px] font-bold uppercase text-[#888B9F]">High</p>
                    <p className="tabular-nums text-xs font-extrabold text-[#8AC985]">49</p>
                  </div>
                  <div className="rounded-xl bg-[#3A232B] py-2">
                    <p className="text-[8.5px] font-bold uppercase text-[#888B9F]">Low</p>
                    <p className="tabular-nums text-xs font-extrabold text-[#FFAEC6]">21</p>
                  </div>
                </div>
              </div>
              <div className="rounded-2xl border border-[#323443] bg-[#23242E] p-3.5">
                <p className="text-[10.5px] font-bold text-white">Recent Tests (Last 30 Days)</p>
                <p className="mt-1 text-[10px] leading-relaxed text-[#888B9F]">
                  Privacy-first: shows only your child&apos;s mark plus numeric class stats — never other students&apos; names or scores.
                </p>
              </div>
            </div>
          )}

          {tab === 'notes' && (
            <div className="space-y-3">
              <div className="rounded-2xl border border-[#323443] bg-[#23242E] p-4 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-[#2E2A4A] px-2.5 py-0.5 text-[9.5px] font-bold text-[#A99BF9]">
                    Revision Notes
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#203122] px-2 py-0.5 text-[9.5px] font-bold text-[#8AC985]">
                    <BookOpen className="h-2.5 w-2.5" /> Ready to Read
                  </span>
                </div>
                <p className="text-sm font-extrabold text-white">Chapter Formula Sheet</p>
                <p className="text-[10.5px] leading-relaxed text-[#C4C6D6]">
                  Class notes and revision sheets open cleanly inside the app with smooth two-finger pinch zoom for easy reading.
                </p>
                <div className="flex items-center gap-1.5 rounded-xl bg-[#2A2B37] px-3 py-2 text-[10px] font-semibold text-[#8AC985]">
                  <Calendar className="h-3.5 w-3.5" />
                  <span>Shared directly with your child&apos;s class</span>
                </div>
              </div>

              <div className="rounded-2xl border border-[#323443] bg-[#23242E] p-4 space-y-2">
                <span className="rounded-full bg-[#362F1D] px-2.5 py-0.5 text-[9.5px] font-bold text-[#FCD574]">
                  Exam Prep
                </span>
                <p className="text-sm font-extrabold text-white">Model Question Paper</p>
                <p className="text-[10.5px] text-[#888B9F]">
                  Organized neatly by subject so students can revise anytime before unit tests.
                </p>
              </div>
            </div>
          )}

          {tab === 'settings' && (
            <div className="space-y-3">
              <div className="rounded-2xl border border-[#323443] bg-[#23242E] p-3.5">
                <div className="flex items-center gap-2 text-xs font-extrabold text-white">
                  <Palette className="h-4 w-4 text-[#A99BF9]" />
                  <span>Appearance</span>
                </div>
                <div className="mt-2.5 grid grid-cols-3 gap-1.5 rounded-xl bg-[#1A1B23] p-1 text-[10px] font-bold">
                  <span className="rounded-lg py-1.5 text-center text-[#888B9F]">Light</span>
                  <span className="rounded-lg bg-[#8E7CF0] py-1.5 text-center text-[#15161E]">Dark</span>
                  <span className="rounded-lg py-1.5 text-center text-[#888B9F]">System</span>
                </div>
              </div>

              <div className="flex items-center justify-between rounded-2xl border border-[#323443] bg-[#23242E] px-4 py-3 text-xs font-bold text-white">
                <span className="flex items-center gap-2.5">
                  <KeyRound className="h-4 w-4 text-[#FCD574]" />
                  Change Password
                </span>
                <ChevronRight className="h-4 w-4 text-[#888B9F]" />
              </div>

              <div className="flex items-center justify-between rounded-2xl border border-[#703D4F] bg-[#3A232B] px-4 py-3 text-xs font-bold text-[#FFAEC6]">
                <span className="flex items-center gap-2.5">
                  <LogOut className="h-4 w-4" />
                  Sign Out
                </span>
                <ChevronRight className="h-4 w-4" />
              </div>
            </div>
          )}
        </div>

        {/* EXACT 6-Tab Bottom Bar matching ATC Portal Android App */}
        <div className="grid shrink-0 grid-cols-6 border-t border-[#2B2D3A] bg-[#16171F] px-1.5 py-2">
          {TAB_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onTabChange(item.id)}
                className="flex flex-col items-center gap-0.5 py-0.5"
              >
                <span
                  className={`flex h-7 w-10 items-center justify-center rounded-xl transition ${
                    active ? 'bg-[#8E7CF0] text-[#15161E]' : 'text-[#888B9F]'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                </span>
                <span
                  className={`text-[8.5px] font-bold tracking-tight ${
                    active ? 'text-[#A99BF9]' : 'text-[#888B9F]'
                  }`}
                >
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
