import { Header, Footer } from "@/components/site-header";
import TicketForm from "@/components/ticket-form";
import TrackTicket from "@/components/track-ticket";
import { ensureSeeded } from "@/lib/seed";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  // Ensure the database is seeded on first startup/visit.
  try {
    await ensureSeeded();
  } catch (e) {
    // Don't block the page render if DB isn't ready; the API routes will also attempt seeding.
    console.error("Seed on home page failed:", e);
  }
  return (
    <div className="page-bg min-h-screen">
      <Header />

      {/* Hero */}
      <section className="border-b border-slate-200/70 bg-white/60">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-2 lg:px-8 lg:py-20">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
              Trusted after-sales support
            </div>
            <h1 className="mt-5 text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
              Service &amp; warranty support,{" "}
              <span className="text-emerald-700">made simple.</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Raise a service request for your Emerald Windows installation in minutes. 
              Track progress in real time and know exactly when a technician is on the way.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#raise-ticket"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700"
              >
                Raise a service ticket
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M5 12h14m-6-5 5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
              <a
                href="#track-ticket"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50"
              >
                Track an existing ticket
              </a>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-slate-500">
              <div className="flex items-center gap-2">
                <svg className="h-4 w-4 text-emerald-600" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20 7L9.5 17.5 4 12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
                <span>No login required</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="h-4 w-4 text-emerald-600" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20 7L9.5 17.5 4 12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
                <span>Real-time status updates</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="h-4 w-4 text-emerald-600" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20 7L9.5 17.5 4 12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
                <span>Certified technicians</span>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card sm:p-8">
              <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-4">
                <div>
                  <p className="text-sm font-medium text-slate-500">How it works</p>
                  <p className="mt-1 text-lg font-semibold text-slate-900">3 simple steps</p>
                </div>
                <div className="hidden h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 sm:flex">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M9 12l2 2 4-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M12 21a9 9 0 100-18 9 9 0 000 18z" stroke="currentColor" strokeWidth="1.6"/>
                  </svg>
                </div>
              </div>
              <ol className="mt-5 space-y-5">
                <li className="flex gap-4">
                  <div className="flex h-8 w-8 flex-none items-center justify-center rounded-full bg-emerald-600 text-sm font-semibold text-white">1</div>
                  <div>
                    <p className="font-medium text-slate-900">Raise a ticket</p>
                    <p className="mt-1 text-sm text-slate-600">Share your order number and describe the issue with your window or door.</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <div className="flex h-8 w-8 flex-none items-center justify-center rounded-full bg-emerald-600 text-sm font-semibold text-white">2</div>
                  <div>
                    <p className="font-medium text-slate-900">We assign a technician</p>
                    <p className="mt-1 text-sm text-slate-600">Our support team reviews your request and assigns a certified Emerald technician.</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <div className="flex h-8 w-8 flex-none items-center justify-center rounded-full bg-emerald-600 text-sm font-semibold text-white">3</div>
                  <div>
                    <p className="font-medium text-slate-900">Track to resolution</p>
                    <p className="mt-1 text-sm text-slate-600">Use your Ticket ID to follow progress until the issue is fully resolved.</p>
                  </div>
                </li>
              </ol>
              <div className="mt-6 rounded-xl bg-slate-50 px-4 py-3 text-sm text-slate-600">
                <span className="font-medium text-slate-800">Need help now?</span>{" "}
                Call our support line at <span className="font-medium text-emerald-700">+91 1800-123-4567</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Raise Ticket */}
      <section id="raise-ticket" className="scroll-mt-24">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="mx-auto max-w-4xl">
            <TicketForm />
          </div>
        </div>
      </section>

      {/* Track Ticket */}
      <section id="track-ticket" className="scroll-mt-24 border-t border-slate-200/70 bg-white/40">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="mx-auto max-w-4xl">
            <TrackTicket />
          </div>
        </div>
      </section>

      {/* Trust / info strip */}
      <section className="border-t border-slate-200/70">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3l7 3v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"/><path d="M9 12l2 2 4-5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </div>
              <h3 className="font-semibold text-slate-900">Warranty-backed service</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">Every Emerald Windows installation is backed by our service commitment. We stand behind our workmanship.</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 6v6l4 2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/><circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.6"/></svg>
              </div>
              <h3 className="font-semibold text-slate-900">Fast response</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">We review new tickets promptly and prioritize urgent issues like broken glass and water leakage.</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM4 20a8 8 0 0116 0" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/></svg>
              </div>
              <h3 className="font-semibold text-slate-900">Certified technicians</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">Our trained field technicians handle sliding, casement, tilt &amp; turn, bay windows, and French doors.</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
