import Link from "next/link";

export function BrandMark({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-600 shadow-sm shadow-emerald-600/20">
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <rect x="3" y="3" width="7.5" height="7.5" rx="1.5" fill="white" />
          <rect x="13.5" y="3" width="7.5" height="7.5" rx="1.5" fill="white" fillOpacity="0.85" />
          <rect x="3" y="13.5" width="7.5" height="7.5" rx="1.5" fill="white" fillOpacity="0.85" />
          <rect x="13.5" y="13.5" width="7.5" height="7.5" rx="1.5" fill="white" />
        </svg>
      </div>
      <div className="leading-tight">
        <div className="text-lg font-semibold tracking-tight text-slate-900">
          Emerald <span className="text-emerald-700">Windows</span>
        </div>
        <div className="text-[11px] font-medium uppercase tracking-[0.18em] text-slate-500">
          Service &amp; Warranty
        </div>
      </div>
    </div>
  );
}

export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/70 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="group">
          <BrandMark />
        </Link>
        <nav className="flex items-center gap-2 sm:gap-4">
          <a
            href="/#raise-ticket"
            className="hidden rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50 hover:text-slate-900 sm:inline-flex"
          >
            Raise a ticket
          </a>
          <a
            href="/#track-ticket"
            className="hidden rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50 hover:text-slate-900 sm:inline-flex"
          >
            Track status
          </a>
          <Link
            href="/admin"
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-800"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="text-slate-500" aria-hidden="true">
              <path d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM4 20a8 8 0 0116 0" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
            </svg>
            <span>Admin</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-4 py-8 text-sm text-slate-500 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div className="flex items-center gap-2">
          <span className="inline-block h-2 w-2 rounded-full bg-emerald-500"></span>
          <span>
            <span className="font-medium text-slate-700">Emerald Windows</span>{" "}
            &middot; Service &amp; Warranty Portal
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <span>Support: support@emeraldwindows.com</span>
          <span className="hidden text-slate-300 sm:inline">|</span>
          <span>Mon&ndash;Sat, 9:00 AM &ndash; 6:00 PM</span>
        </div>
      </div>
    </footer>
  );
}
