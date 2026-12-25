import React, { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import {
  ArrowRight,
  Bell,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Code2,
  Download,
  ExternalLink,
  FlaskConical,
  Landmark,
  Mail,
  MapPin,
  Menu,
  Monitor,
  Moon,
  Navigation,
  Phone,
  QrCode,
  Receipt,
  Smartphone,
  Sun,
  Trophy,
  X,
} from 'lucide-react';
import { SITE } from './config/site';
import { ThemeMode, useTheme } from './context/ThemeContext';
import { LoginWalkthrough } from './components/LoginWalkthrough';
import {
  AppTab,
  PortalPreview,
  TAB_DESCRIPTIONS,
  TAB_ITEMS,
} from './components/PortalPreview';

const NAV_LINKS = [
  { href: '#about', label: 'Why Us' },
  { href: '#programs', label: 'Courses' },
  { href: '#sessions', label: 'Timings' },
  { href: '#app', label: 'App' },
  { href: '#how-to-login', label: 'Login' },
  { href: '#live-preview', label: 'Preview' },
  { href: '#faq', label: 'FAQ' },
  { href: '#contact', label: 'Contact' },
];

const HIGHLIGHTS = [
  {
    icon: Bell,
    title: 'Instant Attendance Alerts',
    desc: 'Get a message on your phone as soon as your child reaches class or is marked absent.',
    bg: 'var(--md-sage-container)',
    fg: 'var(--md-on-sage-container)',
    border: 'var(--md-sage-border)',
  },
  {
    icon: Receipt,
    title: 'Simple Fee Receipts',
    desc: 'Easy monthly and yearly fee tracking with instant payment receipts and gentle reminders.',
    bg: 'var(--md-butter-container)',
    fg: 'var(--md-on-butter-container)',
    border: 'var(--md-butter-border)',
  },
  {
    icon: Trophy,
    title: 'Private Test Results',
    desc: 'See your child’s marks along with the class average, highest, and lowest scores — never other students’ names.',
    bg: 'var(--md-primary-container)',
    fg: 'var(--md-on-primary-container)',
    border: 'var(--md-outline-variant)',
  },
  {
    icon: BookOpen,
    title: 'Neat Study Notes',
    desc: 'Formula sheets and revision PDFs sent straight to your child’s class, ready to read anytime.',
    bg: 'var(--md-blush-container)',
    fg: 'var(--md-on-blush-container)',
    border: 'var(--md-blush-border)',
  },
];

const PROGRAMS = [
  {
    icon: BookOpen,
    tag: 'CBSE & State Board',
    title: 'Classes 9th to 12th',
    desc: 'Strong subject coaching for high school and higher secondary students across all main groups: Biology, Maths, and Commerce.',
    points: ['All groups: Bio, Maths & Commerce', 'Clear concepts & daily practice', 'Regular unit & board exam prep'],
    bg: 'var(--md-primary-container)',
    fg: 'var(--md-on-primary-container)',
    border: 'var(--md-outline-variant)',
  },
  {
    icon: FlaskConical,
    tag: 'Competitive Exams',
    title: 'JEE & NEET Training',
    desc: 'Focused exam training built around timed mock tests, careful review, and practical exam strategy.',
    points: ['Regular mock tests & score review', 'Time management & exam strategy', 'Step-by-step problem solving'],
    bg: 'var(--md-sage-container)',
    fg: 'var(--md-on-sage-container)',
    border: 'var(--md-sage-border)',
  },
  {
    icon: Landmark,
    tag: 'Job Preparation',
    title: 'Government Job Exams',
    desc: 'Structured preparation for all government exams across India with steady practice and exam guidance.',
    points: ['All-India government exam prep', 'Aptitude, reasoning & GK practice', 'Mock tests & speed building'],
    bg: 'var(--md-butter-container)',
    fg: 'var(--md-on-butter-container)',
    border: 'var(--md-butter-border)',
  },
  {
    icon: Code2,
    tag: 'Future Skills',
    title: 'Coding & AI',
    desc: 'Beginner-friendly classes teaching practical coding and core AI concepts for students and learners.',
    points: ['Python programming basics', 'Fundamentals of AI', 'Hands-on logic & simple projects'],
    bg: 'var(--md-blush-container)',
    fg: 'var(--md-on-blush-container)',
    border: 'var(--md-blush-border)',
  },
];

const FAQS = [
  {
    q: 'How do parents get login access to the app?',
    a: 'We share your Student ID and a temporary 4-digit PIN when your child joins Aravind Tuition Center. There is no public sign-up, so your child’s details stay private.',
  },
  {
    q: 'Can one parent view two or more children in the same app?',
    a: 'Yes. If you have more than one child studying with us under the same phone number, you can view all of them from one single login.',
  },
  {
    q: 'Do I need to log in every time I open the app?',
    a: 'No. Once you sign in and set your own password, the app stays logged in until you choose Sign Out.',
  },
  {
    q: 'Can other parents see my child’s marks?',
    a: 'No. Parents can only see their own child’s mark along with the class average, highest, and lowest numbers.',
  },
  {
    q: 'What if I forget my password or change my phone?',
    a: 'Please contact Aravind Tuition Center. We will quickly help you reset your password or link your new phone.',
  },
];

export const App: React.FC = () => {
  const { themeMode, setThemeMode } = useTheme();
  const [mobileMenu, setMobileMenu] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [previewTab, setPreviewTab] = useState<AppTab>('home');
  const activeFeature = TAB_DESCRIPTIONS[previewTab];

  const cycleTheme = () => {
    const next: ThemeMode =
      themeMode === 'dark' ? 'light' : themeMode === 'light' ? 'system' : 'dark';
    setThemeMode(next);
  };

  const ThemeIcon = themeMode === 'light' ? Sun : themeMode === 'dark' ? Moon : Monitor;

  const hasAppLink = SITE.appDownloadUrl.trim().length > 0;
  const hasMapQuery = SITE.mapsQuery.trim().length > 0;
  const navHref =
    SITE.mapsUrl.trim() ||
    (hasMapQuery
      ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(SITE.mapsQuery.trim())}`
      : '');
  const embedSrc =
    SITE.mapsEmbedUrl.trim() ||
    (hasMapQuery
      ? `https://maps.google.com/maps?q=${encodeURIComponent(SITE.mapsQuery.trim())}&z=16&output=embed`
      : '');

  return (
    <div className="min-h-screen bg-[var(--md-bg)] text-[var(--md-on-surface)] overflow-x-hidden">
      {/* Sticky Material 3 Top App Bar */}
      <header className="sticky top-0 z-40 border-b border-[var(--md-outline)]/80 bg-[var(--md-bg)]/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 sm:h-[74px] max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <a href="#top" className="flex items-center gap-3 shrink-0">
            <div className="flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center overflow-hidden rounded-xl border border-[var(--md-outline-variant)] bg-[var(--md-surface)] p-0.5 shadow-sm">
              <img src="/logo.png" alt={SITE.name} className="h-full w-full scale-110 object-contain" />
            </div>
            <div className="leading-tight">
              <p className="text-sm sm:text-base font-extrabold tracking-tight">{SITE.name}</p>
              <p className="text-[10px] sm:text-[11px] font-semibold text-[var(--md-on-surface-muted)]">
                Morning &amp; Evening Coaching
              </p>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="whitespace-nowrap rounded-full px-2.5 xl:px-3.5 py-2 text-xs xl:text-sm font-semibold text-[var(--md-on-surface-variant)] hover:bg-[var(--md-surface-container)] hover:text-[var(--md-on-surface)] transition"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={cycleTheme}
              title={`Theme: ${themeMode} (click to switch)`}
              aria-label={`Switch theme (current: ${themeMode})`}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--md-outline)] bg-[var(--md-surface)] text-[var(--md-on-surface-variant)] hover:border-[var(--md-primary)] hover:text-[var(--md-primary)] transition"
            >
              <ThemeIcon className="h-4 w-4" />
            </button>

            <a
              href="#contact"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[var(--md-primary-container)] px-5 py-2.5 text-sm font-bold text-[var(--md-on-primary-container)] hover:opacity-90 transition"
            >
              Enquire Now
            </a>

            <button
              type="button"
              onClick={() => setMobileMenu((v) => !v)}
              aria-label="Toggle menu"
              className="flex lg:hidden h-10 w-10 items-center justify-center rounded-full border border-[var(--md-outline)] bg-[var(--md-surface)] text-[var(--md-on-surface)]"
            >
              {mobileMenu ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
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
                className="mt-2 inline-flex items-center justify-center rounded-full bg-[var(--md-primary)] px-4 py-2.5 text-xs font-bold text-[var(--md-on-primary)]"
              >
                Enquire Now
              </a>
            </div>
          </div>
        ) : null}
      </header>

      <main id="top">
        {/* 1. HERO — ABOUT US */}
        <section className="relative overflow-hidden py-14 sm:py-16 lg:py-20">
          <div className="pointer-events-none absolute -right-28 -top-24 h-80 w-80 rounded-full bg-[#8E7CF0]/18 blur-3xl" />
          <div className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-[#FCD574]/14 blur-3xl" />

          <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8 animate-fade-up">
            {/* Highlighted Logo */}
            <div className="relative mx-auto mb-6 w-fit">
              <div className="pointer-events-none absolute -inset-3 rounded-[36px] bg-gradient-to-br from-[#8E7CF0]/35 via-[#38BDF8]/20 to-[#FCD574]/30 blur-xl" />
              <div className="relative flex h-24 w-24 sm:h-28 sm:w-28 items-center justify-center overflow-hidden rounded-[28px] border border-[var(--md-outline-variant)] bg-[var(--md-surface)] p-2 shadow-2xl">
                <img src="/logo.png" alt={SITE.name} className="h-full w-full scale-110 object-contain" />
              </div>
            </div>

            {/* Brand Name as the Main Hero Headline */}
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-[62px] lg:leading-[1.06]">
              Aravind{' '}
              <span className="text-[var(--md-primary)]">Tuition Center</span>
            </h1>

            <div className="mt-5 flex justify-center">
              <span
                className="m3-chip border !px-4 !py-1.5 !text-xs sm:!text-sm"
                style={{
                  backgroundColor: 'var(--md-butter-container)',
                  color: 'var(--md-on-butter-container)',
                  borderColor: 'var(--md-butter-border)',
                }}
              >
                <BookOpen className="h-4 w-4" />
                Good teaching. Trusted by parents.
              </span>
            </div>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[var(--md-on-surface-variant)] sm:text-lg">
              We offer focused Morning and Evening classes with personal care and regular tests. Parents stay informed every day through our simple <strong className="text-[var(--md-on-surface)]">ATC Portal</strong> mobile app.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a
                href="#about"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--md-primary)] px-6 py-3.5 text-sm font-bold text-[var(--md-on-primary)] shadow-md hover:opacity-95 active:scale-[0.98] transition"
              >
                Why Choose Us
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#app"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--md-outline-variant)] bg-[var(--md-surface)] px-6 py-3.5 text-sm font-bold text-[var(--md-on-surface)] hover:bg-[var(--md-surface-container)] transition"
              >
                <Smartphone className="h-4 w-4 text-[var(--md-primary)]" />
                Get the App
              </a>
            </div>
          </div>
        </section>

        {/* 2. WHY CHOOSE US */}
        <section id="about" className="scroll-mt-20 py-12 sm:py-14 lg:py-16 bg-[var(--md-surface)]/45">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[var(--md-primary)]">
                Why Choose Us
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
                Care for students. Peace of mind for parents.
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

        {/* 3. PROGRAMS & SESSIONS */}
        <section id="programs" className="scroll-mt-20 py-12 sm:py-14 lg:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[var(--md-primary)]">
                What We Offer
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
                Simple, steady learning every day
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
              {PROGRAMS.map((prog) => {
                const Icon = prog.icon;
                return (
                  <div key={prog.title} className="m3-card m3-card-hover flex flex-col p-7">
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className="m3-chip border"
                        style={{
                          backgroundColor: prog.bg,
                          color: prog.fg,
                          borderColor: prog.border,
                        }}
                      >
                        {prog.tag}
                      </span>
                      <div
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border"
                        style={{
                          backgroundColor: prog.bg,
                          color: prog.fg,
                          borderColor: prog.border,
                        }}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                    </div>
                    <h3 className="mt-4 text-xl font-extrabold">{prog.title}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--md-on-surface-muted)]">
                      {prog.desc}
                    </p>
                    <ul className="mt-5 space-y-2 border-t border-[var(--md-outline)] pt-4">
                      {prog.points.map((pt) => (
                        <li key={pt} className="flex items-center gap-2 text-xs font-semibold sm:text-sm">
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#8AC985]" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3B. SESSIONS & CLASS TIMINGS */}
        <section id="sessions" className="scroll-mt-20 py-12 sm:py-14 lg:py-16 bg-[var(--md-surface)]/45">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[var(--md-primary)]">
                Flexible Class Timings
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
                Choose a time that fits your day
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--md-on-surface-muted)] sm:text-base">
                Pick Morning, Evening, or both — students can join the batch that matches their school schedule.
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
                      className="text-[11px] font-extrabold uppercase tracking-wider"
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
                  Fresh morning classes before school hours, with instant arrival alerts and timely schedule updates.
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
                      className="text-[11px] font-extrabold uppercase tracking-wider"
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
                  Guided after-school classes for homework help, revision, and unit tests — with live updates for parents.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 4. ABOUT THE APP + QR CODE TO DOWNLOAD */}
        <section id="app" className="scroll-mt-20 py-12 sm:py-14 lg:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="m3-card overflow-hidden p-7 sm:p-10">
              <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <span className="m3-chip bg-[var(--md-primary-container)] text-[var(--md-on-primary-container)]">
                    <Smartphone className="h-3.5 w-3.5" />
                    ATC Portal Mobile App
                  </span>
                  <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
                    Download the parent app
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--md-on-surface-muted)] sm:text-base">
                    Check daily attendance, class timing changes, fee receipts, test marks, and study notes — all in one easy-to-use Android app made for parents.
                  </p>

                  <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {[
                      'Instant popup alerts on your phone',
                      'One login for all your children',
                      'Light, Dark & Auto themes',
                      'Private and safe family account',
                    ].map((pt) => (
                      <div
                        key={pt}
                        className="flex items-center gap-2 rounded-2xl bg-[var(--md-surface-container)] px-3.5 py-2.5 text-xs font-semibold"
                      >
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#8AC985]" />
                        <span>{pt}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    {hasAppLink ? (
                      <a
                        href={SITE.appDownloadUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-[var(--md-primary)] px-6 py-3.5 text-sm font-bold text-[var(--md-on-primary)] shadow-md hover:opacity-95 active:scale-[0.98] transition"
                      >
                        <Download className="h-4 w-4" />
                        Download ATC Portal App
                      </a>
                    ) : (
                      <a
                        href="#contact"
                        className="inline-flex items-center gap-2 rounded-full bg-[var(--md-primary)] px-6 py-3.5 text-sm font-bold text-[var(--md-on-primary)] shadow-md hover:opacity-95 active:scale-[0.98] transition"
                      >
                        <Download className="h-4 w-4" />
                        Request App at Center
                      </a>
                    )}
                    <a
                      href="#how-to-login"
                      className="inline-flex items-center gap-2 rounded-full border border-[var(--md-outline-variant)] bg-[var(--md-surface-container)] px-5 py-3.5 text-sm font-bold text-[var(--md-on-surface)] hover:opacity-90 transition"
                    >
                      How to Login
                      <ArrowRight className="h-4 w-4" />
                    </a>
                  </div>
                </div>

                {/* Right: QR Code Card */}
                <div className="flex justify-center lg:col-span-5">
                  <div className="w-full max-w-[280px] rounded-[28px] border border-[var(--md-outline-variant)] bg-[var(--md-surface-container)] p-6 text-center">
                    <div className="mx-auto flex h-48 w-48 items-center justify-center rounded-2xl bg-white p-3 shadow-md">
                      {hasAppLink ? (
                        <QRCodeSVG
                          value={SITE.appDownloadUrl}
                          size={168}
                          level="M"
                          fgColor="#1A1B23"
                          bgColor="#FFFFFF"
                        />
                      ) : (
                        <div className="flex flex-col items-center justify-center text-center text-[#1A1B23]">
                          <QrCode className="h-16 w-16 text-[#5E4ED8]" />
                          <p className="mt-2 text-[11px] font-extrabold">QR Coming Soon</p>
                          <p className="mt-0.5 text-[9.5px] font-medium text-[#66697B]">
                            Ask us for the app link
                          </p>
                        </div>
                      )}
                    </div>
                    <p className="mt-4 text-sm font-extrabold">Scan to Download</p>
                    <p className="mt-1 text-xs text-[var(--md-on-surface-muted)]">
                      {hasAppLink
                        ? 'Scan with your phone camera to install ATC Portal.'
                        : 'The download QR code will appear here soon.'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. HOW TO LOGIN (WITH APP SCREENSHOTS) */}
        <section id="how-to-login" className="scroll-mt-20 py-12 sm:py-14 lg:py-16 bg-[var(--md-surface)]/45">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[var(--md-primary)]">
                Quick Setup Guide
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
                How to login in 3 simple steps
              </h2>
              <p className="mt-2.5 text-sm text-[var(--md-on-surface-muted)]">
                {SITE.portalAppNote}
              </p>
            </div>

            <div className="mt-10">
              <LoginWalkthrough />
            </div>
          </div>
        </section>

        {/* 6. INTERACTIVE LIVE PREVIEW */}
        <section id="live-preview" className="scroll-mt-20 py-12 sm:py-14 lg:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <div className="mb-7">
                  <span
                    className="m3-chip border"
                    style={{
                      backgroundColor: 'var(--md-sage-container)',
                      color: 'var(--md-on-sage-container)',
                      borderColor: 'var(--md-sage-border)',
                    }}
                  >
                    <span className="h-2 w-2 animate-pulse rounded-full bg-current" />
                    Interactive Live Preview
                  </span>
                  <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
                    Try the app right here
                  </h2>
                  <p className="mt-2 max-w-md text-sm text-[var(--md-on-surface-muted)]">
                    Tap the tabs, switch students, open the bell alerts, or try Light &amp; Dark mode live.
                  </p>
                </div>

                {/* Interactive feature pills synced with the phone tabs */}
                <div className="mb-6 flex flex-wrap gap-2">
                  {TAB_ITEMS.map((item) => {
                    const Icon = item.icon;
                    const active = previewTab === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setPreviewTab(item.id)}
                        className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-bold transition ${
                          active
                            ? 'border-[var(--md-primary)] bg-[var(--md-primary)] text-[var(--md-on-primary)] shadow-sm'
                            : 'border-[var(--md-outline-variant)] bg-[var(--md-surface)] text-[var(--md-on-surface-variant)] hover:bg-[var(--md-surface-container)]'
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5" />
                        {item.label}
                      </button>
                    );
                  })}
                </div>

                <div key={previewTab} className="animate-fade-up">
                  <span className="m3-chip bg-[var(--md-primary-container)] text-[var(--md-on-primary-container)]">
                    <Smartphone className="h-3.5 w-3.5" />
                    {activeFeature.badge}
                  </span>
                  <h3 className="mt-3.5 text-xl font-extrabold tracking-tight sm:text-2xl">
                    {activeFeature.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--md-on-surface-muted)] sm:text-base">
                    {activeFeature.desc}
                  </p>

                  <div className="mt-6 space-y-2.5 text-xs font-semibold text-[var(--md-on-surface-variant)] sm:text-sm">
                    {activeFeature.points.map((pt) => (
                      <div key={pt} className="flex items-center gap-2.5">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#8AC985]" />
                        <span>{pt}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <p className="mt-6 text-[11px] font-medium text-[var(--md-on-surface-muted)]">
                  Tap any button above or any tab inside the phone to explore. Sample data is shown for preview.
                </p>
              </div>

              <div className="lg:col-span-6">
                <PortalPreview tab={previewTab} onTabChange={setPreviewTab} />
              </div>
            </div>
          </div>
        </section>

        {/* 7. FAQ */}
        <section id="faq" className="scroll-mt-20 py-12 sm:py-14 lg:py-16 bg-[var(--md-surface)]/45">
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

        {/* 8. CONTACT & LOCATION */}
        <section id="contact" className="scroll-mt-20 py-12 sm:py-14 lg:py-16">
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

            <div className="mt-10 grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12">
              <div className="m3-card flex flex-col justify-between p-7 sm:p-8 lg:col-span-5">
                <div>
                  <span className="m3-chip bg-[var(--md-primary-container)] text-[var(--md-on-primary-container)]">
                    <Mail className="h-3.5 w-3.5" />
                    Direct Contact
                  </span>
                  <h3 className="mt-4 text-xl font-extrabold">Admissions &amp; Questions</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--md-on-surface-muted)]">
                    Want to know about batches, timings, or fees? Write to us anytime and we will gladly help.
                  </p>

                  <div className="mt-6 space-y-3">
                    {SITE.contactEmail ? (
                      <a
                        href={`mailto:${SITE.contactEmail}`}
                        className="flex items-center gap-3.5 rounded-2xl border border-[var(--md-outline)] bg-[var(--md-surface-container)] p-3.5 transition hover:border-[var(--md-primary)]"
                      >
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--md-primary-container)] text-[var(--md-on-primary-container)]">
                          <Mail className="h-4 w-4" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-[10px] font-bold uppercase tracking-wider text-[var(--md-on-surface-muted)]">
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
                        className="flex items-center gap-3.5 rounded-2xl border border-[var(--md-outline)] bg-[var(--md-surface-container)] p-3.5 transition hover:border-[var(--md-primary)]"
                      >
                        <div
                          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border"
                          style={{
                            backgroundColor: 'var(--md-sage-container)',
                            color: 'var(--md-on-sage-container)',
                            borderColor: 'var(--md-sage-border)',
                          }}
                        >
                          <Phone className="h-4 w-4" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-[10px] font-bold uppercase tracking-wider text-[var(--md-on-surface-muted)]">
                            Call Us
                          </p>
                          <p className="truncate text-sm font-extrabold text-[var(--md-on-surface)]">
                            {SITE.contactPhone}
                          </p>
                        </div>
                        <ExternalLink className="h-4 w-4 shrink-0 text-[var(--md-on-surface-muted)]" />
                      </a>
                    ) : null}
                    {SITE.mapsQuery ? (
                      <a
                        href={navHref}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-start gap-3.5 rounded-2xl border border-[var(--md-outline)] bg-[var(--md-surface-container)] p-3.5 transition hover:border-[var(--md-primary)]"
                      >
                        <div
                          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border"
                          style={{
                            backgroundColor: 'var(--md-butter-container)',
                            color: 'var(--md-on-butter-container)',
                            borderColor: 'var(--md-butter-border)',
                          }}
                        >
                          <MapPin className="h-4 w-4" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-[10px] font-bold uppercase tracking-wider text-[var(--md-on-surface-muted)]">
                            Location
                          </p>
                          <p className="mt-0.5 text-xs font-bold leading-relaxed text-[var(--md-on-surface)]">
                            {SITE.locationText}
                          </p>
                        </div>
                        <Navigation className="mt-1 h-4 w-4 shrink-0 text-[var(--md-primary)]" />
                      </a>
                    ) : null}
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-2.5">
                  {SITE.contactEmail ? (
                    <a
                      href={`mailto:${SITE.contactEmail}`}
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[var(--md-primary)] px-5 py-3 text-sm font-bold text-[var(--md-on-primary)] shadow-md hover:opacity-95 active:scale-[0.98] transition"
                    >
                      <Mail className="h-4 w-4" />
                      Send Email
                    </a>
                  ) : null}
                  {navHref ? (
                    <a
                      href={navHref}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-[var(--md-outline-variant)] bg-[var(--md-surface-container)] px-5 py-3 text-sm font-bold text-[var(--md-on-surface)] hover:border-[var(--md-primary)] transition"
                    >
                      <Navigation className="h-4 w-4 text-[var(--md-primary)]" />
                      Directions
                    </a>
                  ) : null}
                </div>
              </div>

              <div className="m3-card relative overflow-hidden p-2 lg:col-span-7 min-h-[300px] sm:min-h-[340px]">
                {embedSrc ? (
                  <div className="relative h-full w-full overflow-hidden rounded-[22px]">
                    <iframe
                      title={`${SITE.name} on Google Maps`}
                      src={embedSrc}
                      className="h-full min-h-[300px] w-full border-0"
                      loading="lazy"
                      referrerPolicy="strict-origin-when-cross-origin"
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
                    <p className="text-sm font-extrabold">{SITE.name}</p>
                    <p className="mt-1.5 max-w-sm text-xs leading-relaxed text-[var(--md-on-surface-muted)]">
                      Visit us during Morning or Evening class hours, or send us an email for directions.
                    </p>
                  </div>
                )}
              </div>
            </div>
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
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-[var(--md-on-surface)] transition"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
