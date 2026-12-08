"use client";

import { useEffect, useState } from "react";
import { formatDateTime, statusBadgeClass, urgencyBadgeClass } from "@/lib/constants";

type Ticket = {
  ticketId: string;
  customerName: string;
  phoneNumber: string;
  orderNumber: string;
  windowType: string;
  issueCategory: string;
  urgency: string;
  description: string;
  status: string;
  assignedTechnician: string;
  technicianNote: string;
  createdAt: string;
  updatedAt: string;
};

export default function TrackTicket() {
  const [ticketId, setTicketId] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [ticket, setTicket] = useState<Ticket | null>(null);

  // Prefill from sessionStorage if user just created a ticket
  useEffect(() => {
    try {
      const last = sessionStorage.getItem("lastTicketId");
      if (last) {
        setTicketId(last);
        sessionStorage.removeItem("lastTicketId");
        // auto-lookup
        void lookup(last);
      }
    } catch {
      // ignore
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function lookup(idOverride?: string) {
    const id = (idOverride ?? ticketId).trim();
    if (!id) {
      setError("Please enter a Ticket ID (for example, EW-1001).");
      setTicket(null);
      return;
    }
    setLoading(true);
    setError(null);
    setTicket(null);
    try {
      const res = await fetch(`/api/tickets/track?id=${encodeURIComponent(id)}`);
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Ticket not found.");
      }
      setTicket(data.ticket);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    void lookup();
  }

  const statusSteps = ["Open", "Technician Assigned", "In Progress", "Resolved"];
  const currentStepIndex = ticket ? statusSteps.indexOf(ticket.status) : -1;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card sm:p-8">
      <div className="mb-6">
        <p className="text-sm font-semibold text-emerald-700">Track your request</p>
        <h2 className="mt-1 text-2xl font-semibold tracking-tight text-slate-900">
          Check ticket status
        </h2>
        <p className="mt-2 text-sm text-slate-600">
          Enter your Ticket ID to see the latest status, assigned technician, and update time.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row">
        <label htmlFor="trackTicketId" className="sr-only">Ticket ID</label>
        <div className="relative flex-1">
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.6"/>
              <path d="M20 20l-3.5-3.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
            </svg>
          </div>
          <input
            id="trackTicketId"
            value={ticketId}
            onChange={(e) => setTicketId(e.target.value)}
            placeholder="Enter Ticket ID (e.g. EW-1001)"
            className="block w-full rounded-lg border border-slate-300 bg-white py-2.5 pl-10 pr-3.5 text-sm text-slate-900 placeholder:text-slate-400 shadow-sm transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {loading ? "Checking..." : "Track ticket"}
        </button>
      </form>

      {error && (
        <div className="mt-4 rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
          {error}
        </div>
      )}

      {ticket && (
        <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50/60 p-5">
          <div className="flex flex-col gap-4 border-b border-slate-200 pb-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-lg font-semibold text-slate-900">{ticket.ticketId}</span>
                <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${statusBadgeClass(ticket.status)}`}>
                  {ticket.status}
                </span>
                <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${urgencyBadgeClass(ticket.urgency)}`}>
                  {ticket.urgency} urgency
                </span>
              </div>
              <p className="mt-1.5 text-sm text-slate-600">
                <span className="font-medium text-slate-800">{ticket.issueCategory}</span>
                <span className="mx-2 text-slate-300">|</span>
                <span>{ticket.windowType}</span>
                <span className="mx-2 text-slate-300">|</span>
                <span>Order {ticket.orderNumber}</span>
              </p>
            </div>
            <div className="text-left text-xs text-slate-500 sm:text-right">
              <p>Raised: {formatDateTime(ticket.createdAt)}</p>
              <p className="mt-1">Last updated: {formatDateTime(ticket.updatedAt)}</p>
            </div>
          </div>

          {/* Progress tracker */}
          <div className="py-5">
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500">Progress</p>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {statusSteps.map((step, idx) => {
                const done = currentStepIndex >= idx;
                const current = currentStepIndex === idx;
                return (
                  <div key={step} className="flex items-start gap-2.5">
                    <div className={`mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-full border text-[10px] font-bold ${
                      done
                        ? "border-emerald-600 bg-emerald-600 text-white"
                        : "border-slate-300 bg-white text-slate-400"
                    } ${current ? "ring-4 ring-emerald-100" : ""}`}>
                      {done ? (
                        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20 7L9.5 17.5 4 12" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"/></svg>
                      ) : (
                        idx + 1
                      )}
                    </div>
                    <span className={`text-xs leading-5 ${done ? "font-medium text-slate-800" : "text-slate-500"}`}>
                      {step}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <dl className="grid grid-cols-1 gap-4 border-t border-slate-200 pt-4 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-xs font-medium uppercase tracking-wider text-slate-500">Customer</dt>
              <dd className="mt-1 text-slate-800">{ticket.customerName}</dd>
            </div>
            <div>
              <dt className="text-xs font-medium uppercase tracking-wider text-slate-500">Assigned technician</dt>
              <dd className="mt-1 text-slate-800">
                {ticket.assignedTechnician && ticket.assignedTechnician !== "Unassigned" ? (
                  <span className="inline-flex items-center gap-2">
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-emerald-100 text-[10px] font-bold text-emerald-700">
                      {ticket.assignedTechnician.split(" ").map((p) => p[0]).slice(0, 2).join("")}
                    </span>
                    {ticket.assignedTechnician}
                  </span>
                ) : (
                  <span className="text-slate-500">Not assigned yet</span>
                )}
              </dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-xs font-medium uppercase tracking-wider text-slate-500">Issue reported</dt>
              <dd className="mt-1 leading-relaxed text-slate-700">{ticket.description}</dd>
            </div>
          </dl>
        </div>
      )}

      <p className="mt-5 text-xs text-slate-500">
        Tip: Your Ticket ID was shown when you submitted the request. It looks like <span className="font-mono text-slate-700">EW-1001</span>.
      </p>
    </div>
  );
}
