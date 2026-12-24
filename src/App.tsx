import React, { useState } from 'react';
import {
  ArrowRight,
  Bell,
  BookOpen,
  CalendarClock,
  CheckCircle2,
  ChevronDown,
  ExternalLink,
  FileLock2,
  Mail,
  MapPin,
  Menu,
  Monitor,
  Moon,
  Navigation,
  Phone,
  Receipt,
  ShieldCheck,
  Smartphone,
  Sun,
  Trophy,
  Users,
  X,
} from 'lucide-react';
import { SITE } from './config/site';
import { ThemeMode, useTheme } from './context/ThemeContext';
import { PortalPreview } from './components/PortalPreview';

const NAV_LINKS = [
  { href: '#features', label: 'Why ATC' },
  { href: '#programs', label: 'Programs' },
  { href: '#sessions', label: 'Sessions' },
  { href: '#portal', label: 'Parent App' },
  { href: '#faq', label: 'FAQ' },
  { href: '#contact', label: 'Contact' },
];

const HIGHLIGHTS = [
  {
    icon: Bell,
    title: 'Instant Arrival Alerts',
    desc: 'Parents receive real-time push notifications as soon as attendance is marked Present or Absent for each session.',
    bg: 'var(--md-sage-container)',
    fg: 'var(--md-on-sage-container)',
    border: 'var(--md-sage-border)',
  },
  {
    icon: Receipt,
    title: 'Clear Fee Receipts',
    desc: 'Supports monthly and advance/yearly plans with instant digital receipt confirmations and timely due reminders.',
    bg: 'var(--md-butter-container)',
    fg: 'var(--md-on-butter-container)',
    border: 'var(--md-butter-border)',
  },
  {
    icon: Trophy,
    title: 'Private Test Analytics',
    desc: 'Every published test shares your child’s score alongside numeric Class Avg, High, and Low — never other students’ names.',
    bg: 'var(--md-primary-container)',
    fg: 'var(--md-on-primary-container)',
    border: 'var(--md-outline-variant)',
  },
  {
    icon: FileLock2,
    title: 'Protected Study Notes',
    desc: 'Time-limited, view-only PDFs with smooth pinch-to-zoom, watermarking, and screenshot protection inside the app.',
    bg: 'var(--md-blush-container)',
    fg: 'var(--md-on-blush-container)',
    border: 'var(--md-blush-border)',
  },
];

const PROGRAMS = [
  {
    tag: 'Regular Coaching',
    title: 'School Curriculum Mastery',
    desc: 'Structured daily classes built around concept clarity, step-by-step problem solving, and consistent revision across core subjects.',
    points: ['Daily guided practice', 'Focused doubt clearing', 'Organized batch groups'],
  },
  {
    tag: 'Assessment Track',
    title: 'Frequent Unit & Model Tests',
    desc: 'Scheduled tests keep students exam-ready with quick grading, clear corrections, and transparent performance updates for parents.',
    points: ['Score published to app', 'Section Avg / High / Low', 'Updated mark alerts'],
  },
  {
    tag: 'Resources',
    title: 'Curated Notes & Announcements',
    desc: 'Key formulas, revision handouts, and important center notices delivered directly to the right class or batch — never lost in chat feeds.',
    points: ['Class & batch targeting', 'Image poster notices', 'In-app expiry tracking'],
  },
];

const FAQS = [
  {
    q: 'How do parents get login access to the ATC Portal app?',
    a: 'There is no public sign-up. Student IDs and initial login PINs are issued directly by Aravind Tuition Center when a student joins, ensuring only verified families can access records.',
  },
  {
    q: 'Can one parent track multiple children in the same app?',
    a: 'Yes. Siblings registered under the same parent phone number are automatically linked to a single parent login, with easy switching for attendance, fees, test scores, and notes.',
  },
  {
    q: 'How do instant schedule changes and cancellations reach parents?',
    a: 'Whenever a Morning or Evening batch timing is adjusted or cancelled for Today or Tomorrow, affected parents receive a high-priority push notification and a highlighted banner on their Home screen.',
  },
  {
    q: 'Are other students’ marks visible to parents?',
    a: 'No. Parents only ever see their own child’s mark along with anonymous class summary statistics (Average, Highest, and Lowest).',
  },
  {
    q: 'What if a parent changes their phone or forgets their password?',
    a: 'Contact Aravind Tuition Center directly. The center can safely reset your device lock or issue a new temporary PIN in seconds.',
  },
];

export const App: React.FC = () => {
  const { themeMode, setThemeMode } = useTheme();
  const [mobileMenu, setMobileMenu] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const cycleTheme = () => {
    const next: ThemeMode =
      themeMode === 'dark' ? 'light' : themeMode === 'light' ? 'system' : 'dark';
    setThemeMode(next);
  };

  const ThemeIcon = themeMode === 'light' ? Sun : themeMode === 'dark' ? Moon : Monitor;

  return (
    <div className="min-h-screen bg-[var(--md-bg)] text-[var(--md-on-surface)] overflow-x-hidden">
      {/* Sticky Material 3 Top App Bar */}
      <header className="sticky top-0 z-40 border-b border-[var(--md-outline)]/80 bg-[var(--md-bg)]/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <a href="#top" className="flex items-center gap-2.5 shrink-0">
            <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl border border-[var(--md-outline)] bg-[var(--md-surface)] p-0.5 shadow-sm">
              <img src="/logo.png" alt={SITE.name} className="h-full w-full scale-110 object-contain" />
            </div>
            <div className="leading-tight">
              <p className="text-sm font-extrabold tracking-tight">{SITE.name}</p>
              <p className="text-[10px] font-semibold text-[var(--md-on-surface-muted)]">
                Morning &amp; Evening Coaching
              </p>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-full px-3.5 py-2 text-xs font-semibold text-[var(--md-on-surface-variant)] hover:bg-[var(--md-surface-container)] hover:text-[var(--md-on-surface)] transition"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={cycleTheme}
              title={`Theme: ${themeMode} (click to switch)`}
              aria-label={`Switch theme (current: ${themeMode})`}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--md-outline)] bg-[var(--md-surface)] text-[var(--md-on-surface-variant)] hover:border-[var(--md-primary)] hover:text-[var(--md-primary)] transition"
            >
              <ThemeIcon className="h-4 w-4" />
            </button>

            <a
              href="#contact"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[var(--md-primary-container)] px-4 py-2 text-xs font-bold text-[var(--md-on-primary-container)] hover:opacity-90 transition"
            >
              Enquire Now
            </a>

            <button
              type="button"
              onClick={() => setMobileMenu((v) => !v)}
              aria-label="Toggle menu"
              className="flex lg:hidden h-9 w-9 items-center justify-center rounded-full border border-[var(--md-outline)] bg-[var(--md-surface)] text-[var(--md-on-surface)]"
            >
              {mobileMenu ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer Menu */}
        {mobileMenu ? (
          <div className="border-t border-[var(--md-outline)] bg-[var(--md-surface)] px-4 py-4 lg:hidden">
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenu(false)}
                  className="rounded-2xl px-4 py-2.5 text-sm font-semibold text-[var(--md-on-surface-variant)] hover:bg-[var(--md-surface-container)] hover:text-[var(--md-on-surface)]"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setMobileMenu(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[var(--md-primary)] px-4 py-2.5 text-xs font-bold text-[var(--md-on-primary)]"
              >
                Enquire Now
              </a>
            </div>
          </div>
        ) : null}
      </header>

      <main id="top">
        {/* HERO SECTION */}
        <section className="relative overflow-hidden py-14 sm:py-20 lg:py-24">
          {/* Decorative M3 Pastel Orbs */}
          <div className="pointer-events-none absolute -right-28 -top-24 h-80 w-80 rounded-full bg-[#8E7CF0]/18 blur-3xl" />
          <div className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-[#FCD574]/14 blur-3xl" />

          <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="lg:col-span-7 animate-fade-up">
              <span
                className="m3-chip mb-5 border"
                style={{
                  backgroundColor: 'var(--md-butter-container)',
                  color: 'var(--md-on-butter-container)',
                  borderColor: 'var(--md-butter-border)',
                }}
              >
                <BookOpen className="h-3.5 w-3.5" />
                Aravind Tuition Center
              </span>

              <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-[56px] lg:leading-[1.08]">
                Focused coaching.{' '}
                <span className="text-[var(--md-primary)]">Connected parents.</span>
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--md-on-surface-variant)] sm:text-lg">
                Dedicated Morning and Evening tuition batches paired with the{' '}
                <strong className="text-[var(--md-on-surface)]">ATC Portal</strong> mobile app — keeping every parent informed on attendance, timings, fees, test scores, and study notes in real time.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#programs"
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--md-primary)] px-6 py-3.5 text-sm font-bold text-[var(--md-on-primary)] shadow-md hover:opacity-95 active:scale-[0.98] transition"
                >
                  Explore Programs
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#portal"
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--md-outline-variant)] bg-[var(--md-surface)] px-6 py-3.5 text-sm font-bold text-[var(--md-on-surface)] hover:bg-[var(--md-surface-container)] transition"
                >
                  <Smartphone className="h-4 w-4 text-[var(--md-primary)]" />
                  ATC Portal App
                </a>
              </div>

              <div className="mt-9 flex flex-wrap gap-x-6 gap-y-2.5 text-xs font-semibold text-[var(--md-on-surface-muted)]">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#8AC985]" />
                  Morning &amp; Evening Batches
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#8AC985]" />
                  Instant Attendance Alerts
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#8AC985]" />
                  Single Login for Siblings
                </span>
              </div>
            </div>

            <div className="lg:col-span-5 animate-float-slow">
              <PortalPreview />
            </div>
          </div>
        </section>

        {/* HIGHLIGHTS */}
        <section id="features" className="py-14 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[var(--md-primary)]">
                Why Parents Choose Us
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
                Clarity &amp; peace of mind every single day
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {HIGHLIGHTS.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="m3-card m3-card-hover p-6">
                    <div
                      className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border"
                      style={{
                        backgroundColor: item.bg,
                        color: item.fg,
                        borderColor: item.border,
                      }}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-base font-extrabold">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--md-on-surface-muted)]">
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* PROGRAMS */}
        <section id="programs" className="py-14 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[var(--md-primary)]">
                  Academic Structure
                </p>
                <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
                  Built for steady understanding and strong results
                </h2>
              </div>
              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[var(--md-primary)] hover:underline"
              >
                Enquire about classes <ArrowRight className="h-4 w-4" />
              </a>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-3">
              {PROGRAMS.map((prog) => (
                <div key={prog.title} className="m3-card m3-card-hover flex flex-col p-7">
                  <span className="m3-chip w-fit bg-[var(--md-primary-container)] text-[var(--md-on-primary-container)]">
                    {prog.tag}
                  </span>
                  <h3 className="mt-4 text-xl font-extrabold">{prog.title}</h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[var(--md-on-surface-muted)]">
                    {prog.desc}
                  </p>
                  <ul className="mt-6 space-y-2 border-t border-[var(--md-outline)] pt-5">
                    {prog.points.map((pt) => (
                      <li key={pt} className="flex items-center gap-2 text-xs font-semibold">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#8AC985]" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SESSIONS */}
        <section id="sessions" className="py-14 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[var(--md-primary)]">
                Flexible Daily Schedule
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
                Morning &amp; Evening sessions
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--md-on-surface-muted)]">
                Students can enroll in Morning, Evening, or multiple batches based on their school timetable. Any timing update or holiday is notified directly to parents.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
              <div
                className="rounded-[28px] border p-7"
                style={{
                  backgroundColor: 'var(--md-butter-container)',
                  borderColor: 'var(--md-butter-border)',
                }}
              >
                <div className="flex items-center gap-3">
                  <div
                    className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--md-surface)]"
                    style={{ color: 'var(--md-on-butter-container)' }}
                  >
                    <Sun className="h-6 w-6" />
                  </div>
                  <div>
                    <p
                      className="text-xs font-extrabold uppercase tracking-wider"
                      style={{ color: 'var(--md-on-butter-container)' }}
                    >
                      AM Slot
                    </p>
                    <h3 className="text-xl font-extrabold text-[var(--md-on-surface)]">
                      Morning Session
                    </h3>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-[var(--md-on-surface-variant)]">
                  Start the day with fresh focus before school hours. Parents receive instant morning arrival notifications and can view any schedule updates on their Home screen.
                </p>
              </div>

              <div
                className="rounded-[28px] border p-7"
                style={{
                  backgroundColor: 'var(--md-primary-container)',
                  borderColor: 'var(--md-outline-variant)',
                }}
              >
                <div className="flex items-center gap-3">
                  <div
                    className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--md-surface)]"
                    style={{ color: 'var(--md-primary)' }}
                  >
                    <Moon className="h-6 w-6" />
                  </div>
                  <div>
                    <p
                      className="text-xs font-extrabold uppercase tracking-wider"
                      style={{ color: 'var(--md-on-primary-container)' }}
                    >
                      PM Slot
                    </p>
                    <h3 className="text-xl font-extrabold text-[var(--md-on-surface)]">
                      Evening Session
                    </h3>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-[var(--md-on-surface-variant)]">
                  Structured after-school coaching for homework reinforcement, exam preparation, and regular tests — with live attendance tracking and timely alerts.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* PARENT APP */}
        <section id="portal" className="py-14 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[var(--md-primary)]">
                Digital Companion
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
                Stay connected with the ATC Portal app
              </h2>
            </div>

            <div className="m3-card mt-10 p-7 sm:p-10">
              <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
                <div className="max-w-xl">
                  <span className="m3-chip bg-[var(--md-primary-container)] text-[var(--md-on-primary-container)]">
                    <Smartphone className="h-3.5 w-3.5" />
                    Parent Mobile App
                  </span>
                  <h3 className="mt-4 text-2xl font-extrabold">ATC Portal — For Parents &amp; Students</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--md-on-surface-muted)]">
                    Designed for simplicity so every parent can check daily updates in one tap. Supports Light, Dark, and System themes along with secure single-device login.
                  </p>
                  <p className="mt-4 text-xs font-medium text-[var(--md-on-surface-muted)]">
                    {SITE.portalAppNote}
                  </p>
                </div>

                <div className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-2 lg:max-w-xl">
                  {[
                    [CalendarClock, 'Live schedule & change banners'],
                    [Users, 'Multi-child single parent login'],
                    [CheckCircle2, 'Monthly attendance calendar'],
                    [Receipt, 'Fee reminders & paid receipts'],
                    [Trophy, 'Test scores & class stats'],
                    [ShieldCheck, 'Watermarked view-only notes'],
                  ].map(([IconComp, label]) => {
                    const I = IconComp as React.ComponentType<{ className?: string }>;
                    return (
                      <div
                        key={label as string}
                        className="flex items-center gap-2.5 rounded-2xl bg-[var(--md-surface-container)] px-3.5 py-3 text-xs font-semibold"
                      >
                        <I className="h-4 w-4 shrink-0 text-[var(--md-primary)]" />
                        <span>{label as string}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="py-14 sm:py-20">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[var(--md-primary)]">
                Common Questions
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
                Frequently asked by parents
              </h2>
            </div>

            <div className="mt-10 space-y-3">
              {FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q} className="m3-card overflow-hidden !rounded-3xl">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                    >
                      <span className="text-sm font-bold sm:text-base">{item.q}</span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[var(--md-on-surface-muted)] transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[var(--md-primary)]' : ''
                        }`}
                      />
                    </button>
                    {isOpen ? (
                      <div className="px-6 pb-5 text-sm leading-relaxed text-[var(--md-on-surface-muted)]">
                        {item.a}
                      </div>
                    ) : null}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* CONTACT / LOCATION & MAPS */}
        <section id="contact" className="py-14 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[var(--md-primary)]">
                Contact &amp; Visit Us
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
                Get in touch with {SITE.name}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--md-on-surface-muted)]">
                {SITE.locationText}
              </p>
            </div>

            {(() => {
              const hasMapQuery = SITE.mapsQuery.trim().length > 0;
              const navHref =
                SITE.mapsUrl.trim() ||
                (hasMapQuery
                  ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(SITE.mapsQuery.trim())}`
                  : '');
              const embedSrc = hasMapQuery
                ? `https://maps.google.com/maps?q=${encodeURIComponent(SITE.mapsQuery.trim())}&z=16&output=embed`
                : '';

              return (
                <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-12">
                  {/* Left: Contact Cards */}
                  <div className="flex flex-col gap-4 lg:col-span-5">
                    {SITE.contactEmail ? (
                      <a
                        href={`mailto:${SITE.contactEmail}`}
                        className="m3-card m3-card-hover flex items-center gap-4 p-5"
                      >
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[var(--md-primary-container)] text-[var(--md-on-primary-container)]">
                          <Mail className="h-5 w-5" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--md-on-surface-muted)]">
                            Email Us
                          </p>
                          <p className="truncate text-sm font-extrabold text-[var(--md-on-surface)]">
                            {SITE.contactEmail}
                          </p>
                        </div>
                        <ExternalLink className="h-4 w-4 shrink-0 text-[var(--md-on-surface-muted)]" />
                      </a>
                    ) : null}

                    {SITE.contactPhone ? (
                      <a
                        href={`tel:${SITE.contactPhone}`}
                        className="m3-card m3-card-hover flex items-center gap-4 p-5"
                      >
                        <div
                          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border"
                          style={{
                            backgroundColor: 'var(--md-sage-container)',
                            color: 'var(--md-on-sage-container)',
                            borderColor: 'var(--md-sage-border)',
                          }}
                        >
                          <Phone className="h-5 w-5" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--md-on-surface-muted)]">
                            Call Us
                          </p>
                          <p className="truncate text-sm font-extrabold text-[var(--md-on-surface)]">
                            {SITE.contactPhone}
                          </p>
                        </div>
                        <ExternalLink className="h-4 w-4 shrink-0 text-[var(--md-on-surface-muted)]" />
                      </a>
                    ) : null}

                    <div className="m3-card flex flex-1 flex-col justify-between p-5">
                      <div className="flex items-start gap-4">
                        <div
                          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border"
                          style={{
                            backgroundColor: 'var(--md-butter-container)',
                            color: 'var(--md-on-butter-container)',
                            borderColor: 'var(--md-butter-border)',
                          }}
                        >
                          <MapPin className="h-5 w-5" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--md-on-surface-muted)]">
                            Center Location
                          </p>
                          <p className="mt-0.5 text-sm font-extrabold">{SITE.locationTitle}</p>
                          <p className="mt-1 text-xs leading-relaxed text-[var(--md-on-surface-muted)]">
                            {hasMapQuery
                              ? SITE.mapsQuery
                              : 'Share your Google Maps link or exact address to enable live map preview and one-tap navigation.'}
                          </p>
                        </div>
                      </div>

                      {navHref ? (
                        <a
                          href={navHref}
                          target="_blank"
                          rel="noreferrer"
                          className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--md-primary)] px-5 py-3 text-xs font-bold text-[var(--md-on-primary)] shadow-md hover:opacity-95 active:scale-[0.98] transition"
                        >
                          <Navigation className="h-4 w-4" />
                          Navigate in Google Maps
                        </a>
                      ) : (
                        <a
                          href={`mailto:${SITE.contactEmail}?subject=Location%20%26%20Admission%20Enquiry`}
                          className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--md-primary)] px-5 py-3 text-xs font-bold text-[var(--md-on-primary)] shadow-md hover:opacity-95 active:scale-[0.98] transition"
                        >
                          <Mail className="h-4 w-4" />
                          Send Email Enquiry
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Right: Live Google Maps Card */}
                  <div className="m3-card relative overflow-hidden p-2 lg:col-span-7 min-h-[300px] sm:min-h-[340px]">
                    {embedSrc ? (
                      <div className="relative h-full w-full overflow-hidden rounded-[22px]">
                        <iframe
                          title={`${SITE.name} on Google Maps`}
                          src={embedSrc}
                          className="h-full min-h-[300px] w-full border-0"
                          loading="lazy"
                          referrerPolicy="no-referrer-when-downgrade"
                          allowFullScreen
                        />
                        {navHref ? (
                          <a
                            href={navHref}
                            target="_blank"
                            rel="noreferrer"
                            className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-[var(--md-primary)] px-4 py-2 text-xs font-bold text-[var(--md-on-primary)] shadow-lg hover:opacity-95 transition"
                          >
                            <Navigation className="h-3.5 w-3.5" />
                            Open Directions
                          </a>
                        ) : null}
                      </div>
                    ) : (
                      <div className="flex h-full min-h-[300px] flex-col items-center justify-center rounded-[22px] bg-[var(--md-surface-container)] p-6 text-center">
                        <div
                          className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl border"
                          style={{
                            backgroundColor: 'var(--md-butter-container)',
                            color: 'var(--md-on-butter-container)',
                            borderColor: 'var(--md-butter-border)',
                          }}
                        >
                          <MapPin className="h-6 w-6" />
                        </div>
                        <p className="text-sm font-extrabold">Google Maps Pin Ready</p>
                        <p className="mt-1.5 max-w-sm text-xs leading-relaxed text-[var(--md-on-surface-muted)]">
                          Send your exact Google Maps link, coordinates, or street address and the live interactive map + one-tap navigation will appear right here.
                        </p>
                        {navHref ? (
                          <a
                            href={navHref}
                            target="_blank"
                            rel="noreferrer"
                            className="mt-4 inline-flex items-center gap-2 rounded-full bg-[var(--md-primary)] px-5 py-2.5 text-xs font-bold text-[var(--md-on-primary)] shadow-md"
                          >
                            <Navigation className="h-4 w-4" />
                            Open in Google Maps
                          </a>
                        ) : null}
                      </div>
                    )}
                  </div>
                </div>
              );
            })()}
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-[var(--md-outline)] bg-[var(--md-surface)] py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl border border-[var(--md-outline)] bg-[var(--md-surface-container)] p-0.5">
              <img src="/logo.png" alt={SITE.name} className="h-full w-full scale-110 object-contain" />
            </div>
            <div>
              <p className="text-sm font-extrabold">{SITE.name}</p>
              <p className="text-xs text-[var(--md-on-surface-muted)]">
                © {new Date().getFullYear()} {SITE.name}. All rights reserved.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs font-semibold text-[var(--md-on-surface-muted)]">
            <a href="#features" className="hover:text-[var(--md-on-surface)] transition">Why ATC</a>
            <a href="#programs" className="hover:text-[var(--md-on-surface)] transition">Programs</a>
            <a href="#sessions" className="hover:text-[var(--md-on-surface)] transition">Sessions</a>
            <a href="#portal" className="hover:text-[var(--md-on-surface)] transition">Parent App</a>
            <a href="#faq" className="hover:text-[var(--md-on-surface)] transition">FAQ</a>
            <a href="#contact" className="hover:text-[var(--md-on-surface)] transition">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
