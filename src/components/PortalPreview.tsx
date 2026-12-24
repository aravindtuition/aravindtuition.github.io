import React, { useState } from 'react';
import {
  Bell,
  CalendarClock,
  CheckCircle2,
  FileText,
  Lock,
  Receipt,
  Trophy,
} from 'lucide-react';

type PreviewTab = 'alerts' | 'marks' | 'fees' | 'notes';

export const PortalPreview: React.FC = () => {
  const [tab, setTab] = useState<PreviewTab>('alerts');

  return (
    <div className="relative mx-auto w-full max-w-[380px]">
      {/* Ambient soft glow */}
      <div className="pointer-events-none absolute -inset-4 rounded-[44px] bg-gradient-to-br from-[#8E7CF0]/25 via-[#8AC985]/15 to-[#FCD574]/20 blur-2xl" />

      <div className="relative rounded-[34px] border border-[var(--md-outline-variant)] bg-[var(--md-surface)] p-4 shadow-2xl">
        {/* Top app bar */}
        <div className="mb-3 flex items-center justify-between px-1">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-xl border border-[var(--md-outline)] bg-[var(--md-surface-container)] p-0.5">
              <img src="/logo.png" alt="ATC" className="h-full w-full scale-110 object-contain" />
            </div>
            <div>
              <p className="text-xs font-extrabold leading-tight">ATC Portal</p>
              <p className="text-[10px] font-medium text-[var(--md-on-surface-muted)]">
                Parent Companion App
              </p>
            </div>
          </div>
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[var(--md-primary-container)] text-[var(--md-on-primary-container)]">
            <Bell className="h-4 w-4" />
          </span>
        </div>

        {/* Interactive Material 3 Segmented Chips */}
        <div className="mb-3.5 grid grid-cols-4 gap-1 rounded-2xl bg-[var(--md-surface-container)] p-1">
          {(
            [
              ['alerts', 'Alerts'],
              ['marks', 'Marks'],
              ['fees', 'Fees'],
              ['notes', 'Notes'],
            ] as [PreviewTab, string][]
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              className={`rounded-xl py-1.5 text-[11px] font-bold transition-all ${
                tab === id
                  ? 'bg-[var(--md-primary)] text-[var(--md-on-primary)] shadow-sm'
                  : 'text-[var(--md-on-surface-muted)] hover:text-[var(--md-on-surface)]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Screen body */}
        <div className="min-h-[250px] space-y-2.5">
          {tab === 'alerts' && (
            <>
              <div
                className="rounded-2xl border p-3.5"
                style={{
                  backgroundColor: 'var(--md-sage-container)',
                  borderColor: 'var(--md-sage-border)',
                }}
              >
                <div className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0"
                    style={{ color: 'var(--md-on-sage-container)' }}
                  />
                  <div>
                    <p
                      className="text-xs font-extrabold"
                      style={{ color: 'var(--md-on-sage-container)' }}
                    >
                      Reached Class Safely
                    </p>
                    <p className="mt-0.5 text-[11px] leading-snug text-[var(--md-on-surface-variant)]">
                      Instant check-in banner pushed to your phone when Evening attendance is marked Present.
                    </p>
                  </div>
                </div>
              </div>

              <div
                className="rounded-2xl border p-3.5"
                style={{
                  backgroundColor: 'var(--md-butter-container)',
                  borderColor: 'var(--md-butter-border)',
                }}
              >
                <div className="flex items-start gap-2.5">
                  <CalendarClock
                    className="mt-0.5 h-4 w-4 shrink-0"
                    style={{ color: 'var(--md-on-butter-container)' }}
                  />
                  <div>
                    <p
                      className="text-xs font-extrabold"
                      style={{ color: 'var(--md-on-butter-container)' }}
                    >
                      Schedule & Holiday Alerts
                    </p>
                    <p className="mt-0.5 text-[11px] leading-snug text-[var(--md-on-surface-variant)]">
                      Get advance updates for rescheduled timings or cancellations for Today &amp; Tomorrow.
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-[var(--md-outline)] bg-[var(--md-surface-container)] p-3.5">
                <p className="text-[11px] font-bold text-[var(--md-on-surface)]">
                  One Login for Every Sibling
                </p>
                <p className="mt-0.5 text-[11px] text-[var(--md-on-surface-muted)]">
                  Switch smoothly between children enrolled under the same parent phone number.
                </p>
              </div>
            </>
          )}

          {tab === 'marks' && (
            <div className="space-y-2.5">
              <div className="rounded-2xl border border-[var(--md-outline)] bg-[var(--md-surface-container)] p-4">
                <div className="flex items-center justify-between">
                  <span className="m3-chip bg-[var(--md-primary-container)] text-[var(--md-on-primary-container)]">
                    <Trophy className="h-3 w-3" /> Unit Test
                  </span>
                  <span className="text-[10px] font-semibold text-[var(--md-on-surface-muted)]">
                    Sample View
                  </span>
                </div>
                <p className="mt-2.5 text-sm font-extrabold">Mathematics — Unit Test</p>
                <p className="tabular-nums mt-1 text-2xl font-black text-[var(--md-primary)]">
                  44 <span className="text-sm font-bold text-[var(--md-on-surface-muted)]">/ 50</span>
                </p>
                <div className="mt-3 grid grid-cols-3 gap-2 text-center">
                  <div className="rounded-xl bg-[var(--md-primary-container)] py-2">
                    <p className="text-[9px] font-bold uppercase text-[var(--md-on-surface-muted)]">Avg</p>
                    <p className="tabular-nums text-xs font-extrabold text-[var(--md-on-primary-container)]">36.4</p>
                  </div>
                  <div
                    className="rounded-xl py-2"
                    style={{ backgroundColor: 'var(--md-sage-container)' }}
                  >
                    <p className="text-[9px] font-bold uppercase text-[var(--md-on-surface-muted)]">High</p>
                    <p
                      className="tabular-nums text-xs font-extrabold"
                      style={{ color: 'var(--md-on-sage-container)' }}
                    >
                      49
                    </p>
                  </div>
                  <div
                    className="rounded-xl py-2"
                    style={{ backgroundColor: 'var(--md-blush-container)' }}
                  >
                    <p className="text-[9px] font-bold uppercase text-[var(--md-on-surface-muted)]">Low</p>
                    <p
                      className="tabular-nums text-xs font-extrabold"
                      style={{ color: 'var(--md-on-blush-container)' }}
                    >
                      21
                    </p>
                  </div>
                </div>
              </div>
              <p className="px-1 text-[11px] leading-snug text-[var(--md-on-surface-muted)]">
                Privacy-first: parents see only their child&apos;s mark plus numeric class stats — never other students&apos; names or scores.
              </p>
            </div>
          )}

          {tab === 'fees' && (
            <div className="space-y-2.5">
              <div
                className="rounded-2xl border p-4"
                style={{
                  backgroundColor: 'var(--md-sage-container)',
                  borderColor: 'var(--md-sage-border)',
                }}
              >
                <div className="flex items-center justify-between">
                  <span
                    className="inline-flex items-center gap-1.5 text-xs font-extrabold"
                    style={{ color: 'var(--md-on-sage-container)' }}
                  >
                    <Receipt className="h-4 w-4" /> Receipt Confirmed
                  </span>
                  <span className="text-[10px] font-bold text-[var(--md-on-surface-muted)]">
                    Sample
                  </span>
                </div>
                <p className="mt-2 text-xs font-semibold text-[var(--md-on-surface)]">
                  Instant confirmation pushed as soon as Cash / UPI payment is logged at the center.
                </p>
              </div>
              <div className="rounded-2xl border border-[var(--md-outline)] bg-[var(--md-surface-container)] p-4">
                <p className="text-xs font-extrabold">Flexible Monthly &amp; Advance Plans</p>
                <p className="mt-1 text-[11px] leading-relaxed text-[var(--md-on-surface-muted)]">
                  Supports monthly dues, yearly or multi-month advance payments, and automatic renewal reminders — with full 6-month receipt history right inside the app.
                </p>
              </div>
            </div>
          )}

          {tab === 'notes' && (
            <div className="space-y-2.5">
              <div className="rounded-2xl border border-[var(--md-outline)] bg-[var(--md-surface-container)] p-4">
                <div className="flex items-center justify-between">
                  <span className="m3-chip bg-[var(--md-primary-container)] text-[var(--md-on-primary-container)]">
                    <FileText className="h-3 w-3" /> Study Note
                  </span>
                  <span
                    className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-bold"
                    style={{
                      backgroundColor: 'var(--md-butter-container)',
                      color: 'var(--md-on-butter-container)',
                    }}
                  >
                    <Lock className="h-2.5 w-2.5" /> View-Only
                  </span>
                </div>
                <p className="mt-2.5 text-sm font-extrabold">Formula Sheet &amp; Notes</p>
                <p className="mt-1 text-[11px] leading-relaxed text-[var(--md-on-surface-muted)]">
                  Pinch-to-zoom PDF viewer built into the app with student watermarking, screenshot protection, and scheduled expiry dates.
                </p>
              </div>
              <div
                className="rounded-2xl border p-3.5 text-[11px] font-semibold"
                style={{
                  backgroundColor: 'var(--md-primary-container)',
                  borderColor: 'var(--md-outline-variant)',
                  color: 'var(--md-on-primary-container)',
                }}
              >
                Targeted delivery: shared per class, batch, or individual student.
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
