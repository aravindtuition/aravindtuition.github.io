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
  X,
} from 'lucide-react';
import { ThemeMode, useTheme } from '../context/ThemeContext';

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
    desc: 'No confusing menus — just pick your preferred theme (try tapping Light, Dark, or System right inside the phone!), update your password anytime, and stay comfortably signed in.',
    points: [
      'Live Light, Dark & System automatic appearance',
      'Change your password securely anytime',
      'Stays logged in until you tap Sign Out',
    ],
  },
};

/**
 * Interactive replica matching the EXACT ATC Portal Android app.
 * Syncs Light / Dark / System theme live with the website via useTheme(),
 * keeps fixed uniform height across all 6 tabs, and includes a clickable notifications drawer.
 */
export const PortalPreview: React.FC<{
  tab: AppTab;
  onTabChange: (tab: AppTab) => void;
}> = ({ tab, onTabChange }) => {
  const { themeMode, setThemeMode, isDark } = useTheme();
  const [childIdx, setChildIdx] = useState<0 | 1>(0);
  const [showNotifs, setShowNotifs] = useState(false);

  const childName = childIdx === 0 ? 'Student 1' : 'Student 2';
  const childClass = childIdx === 0 ? 'Class 10th' : 'Class 9th';

  // Theme tokens synced with real ATC Portal Light/Dark palette
  const p = isDark
    ? {
        bg: '#1A1B23',
        surface: '#23242E',
        surfaceAlt: '#2A2B37',
        bar: '#16171F',
        border: '#323443',
        divider: '#2B2D3A',
        text: '#F8F8FA',
        textSub: '#C4C6D6',
        muted: '#888B9F',
        accent: '#8E7CF0',
        accentText: '#A99BF9',
        accentBg: '#2E2A4A',
        onAccent: '#15161E',
        sageBg: '#203122',
        sageBorder: '#3C5C3D',
        sageText: '#8AC985',
        butterBg: '#362F1D',
        butterText: '#FCD574',
        blushBg: '#3A232B',
        blushBorder: '#703D4F',
        blushText: '#FFAEC6',
        notch: '#111218',
      }
    : {
        bg: '#F7F7FA',
        surface: '#FFFFFF',
        surfaceAlt: '#F1F1F6',
        bar: '#FFFFFF',
        border: '#E1E2EC',
        divider: '#E8E9F2',
        text: '#1A1B23',
        textSub: '#454759',
        muted: '#717488',
        accent: '#5E4ED8',
        accentText: '#5E4ED8',
        accentBg: '#F0EEFC',
        onAccent: '#FFFFFF',
        sageBg: '#EAF6E9',
        sageBorder: '#B7E0B4',
        sageText: '#2E7330',
        butterBg: '#FFF6D8',
        butterText: '#A86200',
        blushBg: '#FFEBF1',
        blushBorder: '#FFAEC6',
        blushText: '#B5335E',
        notch: '#1A1B23',
      };

  const SiblingSwitcher = () => (
    <div className="mb-3">
      <div
        className="mb-1.5 flex items-center gap-1.5 text-[9.5px] font-extrabold uppercase tracking-wider"
        style={{ color: p.accentText }}
      >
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
              className="rounded-xl border px-3 py-2 text-left transition"
              style={{
                borderColor: active ? p.accent : p.border,
                backgroundColor: active ? p.accentBg : p.surface,
              }}
            >
              <p className="text-[11px] font-extrabold" style={{ color: p.text }}>
                {c.name}
              </p>
              <p className="text-[9.5px]" style={{ color: p.muted }}>
                {c.cls}
              </p>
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

      {/* Live interactive phone frame */}
      <div
        className="relative flex flex-col overflow-hidden rounded-[36px] border-2 shadow-2xl transition-colors duration-200"
        style={{
          backgroundColor: p.bg,
          borderColor: p.border,
          color: p.text,
        }}
      >
        {/* Status Bar */}
        <div
          className="flex shrink-0 items-center justify-between px-5 pt-3 pb-1.5 text-[10px] font-semibold"
          style={{ color: p.textSub }}
        >
          <span>4:56</span>
          <div className="h-3.5 w-16 rounded-full" style={{ backgroundColor: p.notch }} />
          <span>5G · 81%</span>
        </div>

        {/* App Header Bar */}
        <div
          className="flex h-[60px] shrink-0 items-center justify-between border-b px-4"
          style={{ borderColor: p.divider }}
        >
          <div>
            <p className="text-base font-extrabold tracking-tight" style={{ color: p.text }}>
              {HEADER_TITLE[tab]}
            </p>
            {tab === 'home' ? (
              <p className="text-[10px]" style={{ color: p.muted }}>
                Aravind Tuition Center
              </p>
            ) : null}
          </div>
          <button
            type="button"
            onClick={() => setShowNotifs((v) => !v)}
            aria-label="Preview notifications"
            className="relative flex h-9 w-9 items-center justify-center rounded-full border transition hover:scale-105"
            style={{ backgroundColor: p.surface, borderColor: p.border }}
          >
            <Bell className="h-4 w-4" style={{ color: p.text }} />
            <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#FFAEC6] px-1 text-[9px] font-black text-[#15161E]">
              3
            </span>
          </button>
        </div>

        {/* Fixed-Height Screen Body */}
        <div className="relative h-[465px] overflow-y-auto p-4">
          {/* Interactive Notification Drawer Preview */}
          {showNotifs ? (
            <div
              className="absolute inset-0 z-20 flex flex-col p-4 backdrop-blur-sm"
              style={{ backgroundColor: isDark ? 'rgba(26,27,35,0.97)' : 'rgba(247,247,250,0.97)' }}
            >
              <div className="mb-3 flex items-center justify-between">
                <p className="text-sm font-extrabold" style={{ color: p.text }}>
                  Notifications (3)
                </p>
                <button
                  type="button"
                  onClick={() => setShowNotifs(false)}
                  className="rounded-full p-1"
                  style={{ backgroundColor: p.surfaceAlt, color: p.text }}
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="space-y-2.5">
                {[
                  {
                    tag: 'Attendance',
                    title: 'Present — Evening Class',
                    body: 'Student 1 reached Evening class at 4:32 PM.',
                    bg: p.sageBg,
                    fg: p.sageText,
                    target: 'attendance' as AppTab,
                  },
                  {
                    tag: 'Marks',
                    title: 'Mathematics Result Published',
                    body: 'Student 1: 44/50 · Avg: 36.4 · High: 49',
                    bg: p.accentBg,
                    fg: p.accentText,
                    target: 'marks' as AppTab,
                  },
                  {
                    tag: 'Fees',
                    title: 'Fee Receipt Confirmed',
                    body: 'Latest tuition payment receipt logged successfully.',
                    bg: p.butterBg,
                    fg: p.butterText,
                    target: 'payments' as AppTab,
                  },
                ].map((n) => (
                  <button
                    key={n.title}
                    type="button"
                    onClick={() => {
                      setShowNotifs(false);
                      onTabChange(n.target);
                    }}
                    className="w-full rounded-2xl border p-3 text-left transition hover:opacity-90"
                    style={{ backgroundColor: p.surface, borderColor: p.border }}
                  >
                    <span
                      className="inline-block rounded-full px-2 py-0.5 text-[9px] font-bold"
                      style={{ backgroundColor: n.bg, color: n.fg }}
                    >
                      {n.tag}
                    </span>
                    <p className="mt-1.5 text-xs font-extrabold" style={{ color: p.text }}>
                      {n.title}
                    </p>
                    <p className="mt-0.5 text-[10.5px]" style={{ color: p.muted }}>
                      {n.body}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          ) : null}

          {tab === 'home' && (
            <div className="space-y-3">
              <SiblingSwitcher />

              <div
                className="rounded-2xl border p-3.5"
                style={{ backgroundColor: p.surface, borderColor: p.border }}
              >
                <div className="flex items-center justify-between">
                  <span
                    className="text-[10px] font-bold uppercase tracking-wider"
                    style={{ color: p.butterText }}
                  >
                    Today&apos;s Session
                  </span>
                  <span
                    className="rounded-full border px-2 py-0.5 text-[9.5px] font-bold"
                    style={{
                      borderColor: p.sageBorder,
                      backgroundColor: p.sageBg,
                      color: p.sageText,
                    }}
                  >
                    On Time
                  </span>
                </div>
                <p className="mt-1.5 text-sm font-extrabold" style={{ color: p.text }}>
                  {childName} · {childClass}
                </p>
                <p className="mt-0.5 text-[11px]" style={{ color: p.textSub }}>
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

              <div
                className="rounded-2xl border p-3.5"
                style={{ backgroundColor: p.surface, borderColor: p.border }}
              >
                <p className="text-[11px] font-extrabold" style={{ color: p.text }}>
                  Today — All Students
                </p>
                <div className="mt-2.5 divide-y" style={{ borderColor: p.divider }}>
                  <div className="flex items-center justify-between pb-2">
                    <div>
                      <p className="text-[11px] font-bold" style={{ color: p.accentText }}>
                        Student 1 · Class 10th
                      </p>
                      <p className="text-[10px]" style={{ color: p.textSub }}>
                        Morning
                      </p>
                    </div>
                    <span
                      className="rounded-full border px-2.5 py-0.5 text-[10px] font-bold"
                      style={{
                        borderColor: p.sageBorder,
                        backgroundColor: p.sageBg,
                        color: p.sageText,
                      }}
                    >
                      Present
                    </span>
                  </div>
                  <div className="flex items-center justify-between pt-2" style={{ borderColor: p.divider }}>
                    <div>
                      <p className="text-[11px] font-bold" style={{ color: p.accentText }}>
                        Student 2 · Class 9th
                      </p>
                      <p className="text-[10px]" style={{ color: p.textSub }}>
                        Morning
                      </p>
                    </div>
                    <span
                      className="rounded-full border px-2.5 py-0.5 text-[10px] font-bold"
                      style={{
                        borderColor: p.blushBorder,
                        backgroundColor: p.blushBg,
                        color: p.blushText,
                      }}
                    >
                      Absent
                    </span>
                  </div>
                </div>
              </div>

              <div
                className="rounded-2xl border p-3.5"
                style={{ backgroundColor: p.surface, borderColor: p.border }}
              >
                <p className="text-center text-[10.5px] font-bold" style={{ color: p.accentText }}>
                  {childName}&apos;s Monthly Calendar
                </p>
                <div
                  className="mt-1.5 flex items-center justify-between text-xs font-extrabold"
                  style={{ color: p.text }}
                >
                  <ChevronLeft className="h-4 w-4" style={{ color: p.accentText }} />
                  <span>December</span>
                  <ChevronRight className="h-4 w-4" style={{ color: p.accentText }} />
                </div>
                <div className="mt-2 flex justify-center gap-2">
                  <span
                    className="rounded-full border px-2.5 py-0.5 text-[9.5px] font-bold"
                    style={{
                      borderColor: p.sageBorder,
                      backgroundColor: p.sageBg,
                      color: p.sageText,
                    }}
                  >
                    Present: 18
                  </span>
                  <span
                    className="rounded-full border px-2.5 py-0.5 text-[9.5px] font-bold"
                    style={{
                      borderColor: p.blushBorder,
                      backgroundColor: p.blushBg,
                      color: p.blushText,
                    }}
                  >
                    Absent: 1
                  </span>
                </div>
                <div className="mt-2.5 grid grid-cols-7 gap-1 text-center text-[9.5px]">
                  {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => (
                    <span key={i} className="font-bold" style={{ color: p.muted }}>
                      {d}
                    </span>
                  ))}
                  {['', '', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'].map(
                    (d, i) => {
                      const isP = d === '4' || d === '8' || d === '10';
                      const isA = d === '9';
                      const isT = d === '11';
                      return (
                        <span
                          key={i}
                          className="flex h-7 items-center justify-center rounded-full font-bold"
                          style={{
                            backgroundColor: isP ? p.sageBg : isA ? p.blushBg : 'transparent',
                            color: isP ? p.sageText : isA ? p.blushText : p.textSub,
                            border: isT ? `1px solid ${p.accent}` : '1px solid transparent',
                          }}
                        >
                          {d}
                        </span>
                      );
                    }
                  )}
                </div>
              </div>
            </div>
          )}

          {tab === 'payments' && (
            <div className="space-y-3">
              <SiblingSwitcher />

              <div
                className="rounded-2xl border p-3.5"
                style={{ backgroundColor: p.sageBg, borderColor: p.sageBorder }}
              >
                <p
                  className="text-[10px] font-bold uppercase tracking-wider"
                  style={{ color: p.sageText }}
                >
                  Paid Receipt Confirmed
                </p>
                <p className="mt-1 text-xs font-extrabold" style={{ color: p.text }}>
                  {childName} — Monthly Tuition
                </p>
                <p className="mt-0.5 text-[10px]" style={{ color: p.textSub }}>
                  Cash / UPI receipt logged with instant notification alert.
                </p>
              </div>

              <div
                className="space-y-2 rounded-2xl border p-3.5"
                style={{ backgroundColor: p.surface, borderColor: p.border }}
              >
                <p className="text-xs font-extrabold" style={{ color: p.text }}>
                  Payment History (6 Months)
                </p>
                {['Latest Cycle', 'Previous Cycle', 'Two Months Ago'].map((row) => (
                  <div
                    key={row}
                    className="flex items-center justify-between rounded-xl px-3 py-2.5"
                    style={{ backgroundColor: p.surfaceAlt }}
                  >
                    <div>
                      <p className="text-[11px] font-bold" style={{ color: p.text }}>
                        {row}
                      </p>
                      <p className="text-[9.5px]" style={{ color: p.muted }}>
                        {childClass}
                      </p>
                    </div>
                    <span
                      className="rounded-full border px-2 py-0.5 text-[9.5px] font-bold"
                      style={{
                        borderColor: p.sageBorder,
                        backgroundColor: p.sageBg,
                        color: p.sageText,
                      }}
                    >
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

              <div
                className="rounded-2xl border p-4"
                style={{ backgroundColor: p.surface, borderColor: p.border }}
              >
                <div className="flex items-center justify-between">
                  <span
                    className="rounded-full px-2.5 py-0.5 text-[9.5px] font-bold"
                    style={{ backgroundColor: p.accentBg, color: p.accentText }}
                  >
                    Unit Test
                  </span>
                  <span className="text-[9.5px]" style={{ color: p.muted }}>
                    Sample View
                  </span>
                </div>
                <p className="mt-2 text-sm font-extrabold" style={{ color: p.text }}>
                  Mathematics
                </p>
                <p className="tabular-nums mt-1 text-2xl font-black" style={{ color: p.accent }}>
                  44{' '}
                  <span className="text-xs font-bold" style={{ color: p.muted }}>
                    / 50
                  </span>
                </p>
                <div className="mt-3 grid grid-cols-3 gap-2 text-center">
                  <div className="rounded-xl py-2" style={{ backgroundColor: p.accentBg }}>
                    <p className="text-[8.5px] font-bold uppercase" style={{ color: p.muted }}>
                      Avg
                    </p>
                    <p className="tabular-nums text-xs font-extrabold" style={{ color: p.accentText }}>
                      36.4
                    </p>
                  </div>
                  <div className="rounded-xl py-2" style={{ backgroundColor: p.sageBg }}>
                    <p className="text-[8.5px] font-bold uppercase" style={{ color: p.muted }}>
                      High
                    </p>
                    <p className="tabular-nums text-xs font-extrabold" style={{ color: p.sageText }}>
                      49
                    </p>
                  </div>
                  <div className="rounded-xl py-2" style={{ backgroundColor: p.blushBg }}>
                    <p className="text-[8.5px] font-bold uppercase" style={{ color: p.muted }}>
                      Low
                    </p>
                    <p className="tabular-nums text-xs font-extrabold" style={{ color: p.blushText }}>
                      21
                    </p>
                  </div>
                </div>
              </div>
              <div
                className="rounded-2xl border p-3.5"
                style={{ backgroundColor: p.surface, borderColor: p.border }}
              >
                <p className="text-[10.5px] font-bold" style={{ color: p.text }}>
                  Recent Tests (Last 30 Days)
                </p>
                <p className="mt-1 text-[10px] leading-relaxed" style={{ color: p.muted }}>
                  Privacy-first: shows only your child&apos;s mark plus numeric class stats — never other students&apos; names or scores.
                </p>
              </div>
            </div>
          )}

          {tab === 'notes' && (
            <div className="space-y-3">
              <div
                className="space-y-2.5 rounded-2xl border p-4"
                style={{ backgroundColor: p.surface, borderColor: p.border }}
              >
                <div className="flex items-center justify-between">
                  <span
                    className="rounded-full px-2.5 py-0.5 text-[9.5px] font-bold"
                    style={{ backgroundColor: p.accentBg, color: p.accentText }}
                  >
                    Revision Notes
                  </span>
                  <span
                    className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[9.5px] font-bold"
                    style={{ backgroundColor: p.sageBg, color: p.sageText }}
                  >
                    <BookOpen className="h-2.5 w-2.5" /> Ready to Read
                  </span>
                </div>
                <p className="text-sm font-extrabold" style={{ color: p.text }}>
                  Chapter Formula Sheet
                </p>
                <p className="text-[10.5px] leading-relaxed" style={{ color: p.textSub }}>
                  Class notes and revision sheets open cleanly inside the app with smooth two-finger pinch zoom for easy reading.
                </p>
                <div
                  className="flex items-center gap-1.5 rounded-xl px-3 py-2 text-[10px] font-semibold"
                  style={{ backgroundColor: p.surfaceAlt, color: p.sageText }}
                >
                  <Calendar className="h-3.5 w-3.5" />
                  <span>Shared directly with your child&apos;s class</span>
                </div>
              </div>

              <div
                className="space-y-2 rounded-2xl border p-4"
                style={{ backgroundColor: p.surface, borderColor: p.border }}
              >
                <span
                  className="rounded-full px-2.5 py-0.5 text-[9.5px] font-bold"
                  style={{ backgroundColor: p.butterBg, color: p.butterText }}
                >
                  Exam Prep
                </span>
                <p className="text-sm font-extrabold" style={{ color: p.text }}>
                  Model Question Paper
                </p>
                <p className="text-[10.5px]" style={{ color: p.muted }}>
                  Organized neatly by subject so students can revise anytime before unit tests.
                </p>
              </div>
            </div>
          )}

          {tab === 'settings' && (
            <div className="space-y-3">
              <div
                className="rounded-2xl border p-3.5"
                style={{ backgroundColor: p.surface, borderColor: p.border }}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs font-extrabold" style={{ color: p.text }}>
                    <Palette className="h-4 w-4" style={{ color: p.accentText }} />
                    <span>Appearance</span>
                  </div>
                  <span className="text-[9.5px] font-semibold" style={{ color: p.accentText }}>
                    Try it!
                  </span>
                </div>
                <div
                  className="mt-2.5 grid grid-cols-3 gap-1.5 rounded-xl p-1 text-[10px] font-bold"
                  style={{ backgroundColor: p.bg }}
                >
                  {(['light', 'dark', 'system'] as ThemeMode[]).map((mode) => {
                    const active = themeMode === mode;
                    return (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => setThemeMode(mode)}
                        className="rounded-lg py-1.5 capitalize transition"
                        style={{
                          backgroundColor: active ? p.accent : 'transparent',
                          color: active ? p.onAccent : p.muted,
                        }}
                      >
                        {mode}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div
                className="flex items-center justify-between rounded-2xl border px-4 py-3 text-xs font-bold"
                style={{ backgroundColor: p.surface, borderColor: p.border, color: p.text }}
              >
                <span className="flex items-center gap-2.5">
                  <KeyRound className="h-4 w-4" style={{ color: p.butterText }} />
                  Change Password
                </span>
                <ChevronRight className="h-4 w-4" style={{ color: p.muted }} />
              </div>

              <div
                className="flex items-center justify-between rounded-2xl border px-4 py-3 text-xs font-bold"
                style={{
                  backgroundColor: p.blushBg,
                  borderColor: p.blushBorder,
                  color: p.blushText,
                }}
              >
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
        <div
          className="grid shrink-0 grid-cols-6 border-t px-1.5 py-2"
          style={{ backgroundColor: p.bar, borderColor: p.divider }}
        >
          {TAB_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setShowNotifs(false);
                  onTabChange(item.id);
                }}
                className="flex flex-col items-center gap-0.5 py-0.5"
              >
                <span
                  className="flex h-7 w-10 items-center justify-center rounded-xl transition"
                  style={{
                    backgroundColor: active ? p.accent : 'transparent',
                    color: active ? p.onAccent : p.muted,
                  }}
                >
                  <Icon className="h-3.5 w-3.5" />
                </span>
                <span
                  className="text-[8.5px] font-bold tracking-tight"
                  style={{ color: active ? p.accentText : p.muted }}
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
