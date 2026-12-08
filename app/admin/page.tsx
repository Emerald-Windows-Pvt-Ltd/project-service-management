"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { BrandMark } from "@/components/site-header";
import {
  ADMIN_EMAIL,
  ADMIN_PASSWORD,
  TECHNICIANS,
  formatDateTime,
  statusBadgeClass,
  urgencyBadgeClass,
} from "@/lib/constants";

type Ticket = {
  id: number;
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

const STATUS_FILTERS = ["All", "Open", "Technician Assigned", "In Progress", "Resolved"] as const;
const STATUS_OPTIONS = ["Open", "Technician Assigned", "In Progress", "Resolved"] as const;

export default function AdminPage() {
  const [authed, setAuthed] = useState(false);
  const [authChecked, setAuthChecked] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState<string | null>(null);

  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [loading, setLoading] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<(typeof STATUS_FILTERS)[number]>("All");
  const [query, setQuery] = useState("");

  const [selected, setSelected] = useState<Ticket | null>(null);
  const [noteDraft, setNoteDraft] = useState("");
  const [savingNote, setSavingNote] = useState(false);
  const [noteSaved, setNoteSaved] = useState(false);
  const [rowUpdating, setRowUpdating] = useState<string | null>(null);

  useEffect(() => {
    try {
      const v = sessionStorage.getItem("ew_admin_auth");
      if (v === "1") setAuthed(true);
    } catch {
      // ignore
    }
    setAuthChecked(true);
  }, []);

  const fetchTickets = useCallback(async () => {
    setLoading(true);
    setLoadError(null);
    try {
      const res = await fetch("/api/tickets", { cache: "no-store" });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to load tickets.");
      setTickets(data.tickets);
    } catch (err: unknown) {
      setLoadError(err instanceof Error ? err.message : "Failed to load tickets.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (authed) {
      void fetchTickets();
    }
  }, [authed, fetchTickets]);

  function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    if (email.trim().toLowerCase() === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
      setAuthed(true);
      setLoginError(null);
      try {
        sessionStorage.setItem("ew_admin_auth", "1");
      } catch {
        // ignore
      }
    } else {
      setLoginError("Invalid email or password. Use the demo credentials shown below.");
    }
  }

  function handleLogout() {
    setAuthed(false);
    setEmail("");
    setPassword("");
    try {
      sessionStorage.removeItem("ew_admin_auth");
    } catch {
      // ignore
    }
  }

  async function patchTicket(ticketId: string, payload: Record<string, unknown>) {
    setRowUpdating(ticketId);
    try {
      const res = await fetch(`/api/tickets/${encodeURIComponent(ticketId)}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Update failed.");
      const updated: Ticket = data.ticket;
      setTickets((prev) => prev.map((t) => (t.ticketId === updated.ticketId ? updated : t)));
      setSelected((prev) => (prev && prev.ticketId === updated.ticketId ? updated : prev));
      return updated;
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : "Update failed.");
      return null;
    } finally {
      setRowUpdating(null);
    }
  }

  async function handleSaveNote() {
    if (!selected) return;
    setSavingNote(true);
    setNoteSaved(false);
    const updated = await patchTicket(selected.ticketId, { technicianNote: noteDraft });
    setSavingNote(false);
    if (updated) {
      setNoteSaved(true);
      setTimeout(() => setNoteSaved(false), 2000);
    }
  }

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return tickets.filter((t) => {
      const matchesStatus = statusFilter === "All" || t.status === statusFilter;
      const matchesQuery =
        !q ||
        t.ticketId.toLowerCase().includes(q) ||
        t.customerName.toLowerCase().includes(q) ||
        t.orderNumber.toLowerCase().includes(q) ||
        t.phoneNumber.toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [tickets, statusFilter, query]);

  const stats = useMemo(() => {
    const total = tickets.length;
    const open = tickets.filter((t) => t.status === "Open").length;
    const inProgress = tickets.filter((t) => t.status === "In Progress" || t.status === "Technician Assigned").length;
    const resolved = tickets.filter((t) => t.status === "Resolved").length;
    return { total, open, inProgress, resolved };
  }, [tickets]);

  function openDetails(ticket: Ticket) {
    setSelected(ticket);
    setNoteDraft(ticket.technicianNote || "");
    setNoteSaved(false);
  }

  if (!authChecked) {
    return <div className="min-h-screen bg-[#f6faf8]" />;
  }

  if (!authed) {
    return (
      <div className="page-bg min-h-screen">
        <div className="mx-auto flex min-h-screen max-w-7xl flex-col px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <a href="/" className="inline-flex">
              <BrandMark />
            </a>
            <a href="/" className="text-sm font-medium text-slate-600 hover:text-emerald-700">
              &larr; Back to portal
            </a>
          </div>

          <div className="flex flex-1 items-center justify-center py-12">
            <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-card">
              <div className="mb-6 text-center">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-600 text-white">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM4 20a8 8 0 0116 0" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
                  </svg>
                </div>
                <p className="text-sm font-semibold text-emerald-700">Emerald Windows</p>
                <h1 className="mt-1 text-2xl font-semibold tracking-tight text-slate-900">Admin sign in</h1>
                <p className="mt-2 text-sm text-slate-600">Sign in to manage service tickets and technician assignments.</p>
              </div>

              {loginError && (
                <div className="mb-4 rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
                  {loginError}
                </div>
              )}

              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-slate-700">Email</label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="block w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 shadow-sm focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                    placeholder="admin@emeraldwindows.com"
                  />
                </div>
                <div>
                  <label htmlFor="password" className="mb-1.5 block text-sm font-medium text-slate-700">Password</label>
                  <input
                    id="password"
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="block w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 shadow-sm focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                    placeholder="Enter password"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2"
                >
                  Sign in
                </button>
              </form>

              <div className="mt-6 rounded-lg border border-emerald-100 bg-emerald-50/70 px-4 py-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-emerald-800/80">Demo credentials</p>
                <div className="mt-2 space-y-1 text-sm text-slate-700">
                  <p><span className="text-slate-500">Email:</span> <span className="font-mono text-slate-800">{ADMIN_EMAIL}</span></p>
                  <p><span className="text-slate-500">Password:</span> <span className="font-mono text-slate-800">{ADMIN_PASSWORD}</span></p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f6faf8]">
      {/* Top bar */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <a href="/" className="inline-flex">
              <BrandMark />
            </a>
            <span className="hidden rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-inset ring-emerald-200 sm:inline-flex">
              Admin Dashboard
            </span>
          </div>
          <div className="flex items-center gap-3">
            <a href="/" className="hidden text-sm font-medium text-slate-600 hover:text-emerald-700 sm:inline">
              View portal
            </a>
            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="text-slate-500">
                <path d="M9 21H7a2 2 0 01-2-2V5a2 2 0 012-2h2M16 17l5-5-5-5M21 12H9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              Sign out
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-emerald-700">Support operations</p>
            <h1 className="mt-1 text-3xl font-semibold tracking-tight text-slate-900">Service ticket dashboard</h1>
            <p className="mt-2 text-sm text-slate-600">Review incoming requests, assign technicians, and track resolution progress.</p>
          </div>
          <button
            onClick={() => void fetchTickets()}
            className="inline-flex items-center justify-center gap-2 self-start rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm hover:bg-slate-50"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true" className={loading ? "animate-spin" : ""}>
              <path d="M20 12a8 8 0 10-2.34 5.66M20 4v5h-5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Refresh
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard label="Total tickets" value={stats.total} tone="slate" icon="total" />
          <StatCard label="Open" value={stats.open} tone="amber" icon="open" />
          <StatCard label="In progress" value={stats.inProgress} tone="violet" icon="progress" />
          <StatCard label="Resolved" value={stats.resolved} tone="emerald" icon="resolved" />
        </div>

        {/* Filters + Table */}
        <div className="mt-8 rounded-2xl border border-slate-200 bg-white shadow-card">
          <div className="border-b border-slate-200 px-5 py-5 sm:px-6">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <h2 className="text-lg font-semibold text-slate-900">Ticket queue</h2>
                <p className="mt-1 text-sm text-slate-500">
                  Showing {filtered.length} of {tickets.length} tickets
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <div className="relative">
                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.6"/><path d="M20 20l-3.5-3.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/></svg>
                  </div>
                  <input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search ticket ID or customer..."
                    className="w-full rounded-lg border border-slate-300 py-2 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 sm:w-72"
                  />
                </div>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {STATUS_FILTERS.map((s) => {
                const active = statusFilter === s;
                const count = s === "All" ? tickets.length : tickets.filter((t) => t.status === s).length;
                return (
                  <button
                    key={s}
                    onClick={() => setStatusFilter(s)}
                    className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-sm font-medium transition ${
                      active
                        ? "bg-emerald-600 text-white shadow-sm"
                        : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                    }`}
                  >
                    <span>{s}</span>
                    <span className={`rounded-full px-1.5 py-0.5 text-[10px] font-semibold ${active ? "bg-emerald-500 text-white" : "bg-white text-slate-600"}`}>
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {loadError && (
            <div className="m-5 rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
              {loadError}
              <button onClick={() => void fetchTickets()} className="ml-2 underline">Retry</button>
            </div>
          )}

          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200 text-sm">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">Ticket</th>
                  <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">Customer</th>
                  <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">Issue</th>
                  <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">Urgency</th>
                  <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">Assigned technician</th>
                  <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">Status</th>
                  <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">Updated</th>
                  <th className="px-5 py-3 text-right text-xs font-semibold uppercase tracking-wider text-slate-500">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white">
                {loading && tickets.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="px-5 py-14 text-center text-sm text-slate-500">
                      Loading tickets...
                    </td>
                  </tr>
                ) : filtered.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="px-5 py-14 text-center">
                      <p className="text-sm font-medium text-slate-700">No tickets found</p>
                      <p className="mt-1 text-sm text-slate-500">Try adjusting your filter or search query.</p>
                    </td>
                  </tr>
                ) : (
                  filtered.map((t) => (
                    <tr key={t.ticketId} className="hover:bg-slate-50/70">
                      <td className="whitespace-nowrap px-5 py-4">
                        <div className="font-mono text-sm font-semibold text-slate-900">{t.ticketId}</div>
                        <div className="mt-0.5 text-xs text-slate-500">{t.orderNumber}</div>
                      </td>
                      <td className="px-5 py-4">
                        <div className="font-medium text-slate-800">{t.customerName}</div>
                        <div className="mt-0.5 text-xs text-slate-500">{t.phoneNumber}</div>
                      </td>
                      <td className="px-5 py-4">
                        <div className="text-slate-800">{t.issueCategory}</div>
                        <div className="mt-0.5 text-xs text-slate-500">{t.windowType}</div>
                      </td>
                      <td className="whitespace-nowrap px-5 py-4">
                        <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${urgencyBadgeClass(t.urgency)}`}>
                          {t.urgency}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <select
                          value={t.assignedTechnician}
                          disabled={rowUpdating === t.ticketId}
                          onChange={(e) => void patchTicket(t.ticketId, { assignedTechnician: e.target.value })}
                          className="w-full min-w-[160px] rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-sm text-slate-800 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 disabled:opacity-60"
                        >
                          <option value="Unassigned">Unassigned</option>
                          {TECHNICIANS.map((name) => (
                            <option key={name} value={name}>{name}</option>
                          ))}
                        </select>
                      </td>
                      <td className="px-5 py-4">
                        <select
                          value={t.status}
                          disabled={rowUpdating === t.ticketId}
                          onChange={(e) => void patchTicket(t.ticketId, { status: e.target.value })}
                          className={`w-full min-w-[170px] rounded-lg border px-2.5 py-2 text-sm font-medium focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 disabled:opacity-60 ${statusSelectClass(t.status)}`}
                        >
                          {STATUS_OPTIONS.map((s) => (
                            <option key={s} value={s}>{s}</option>
                          ))}
                        </select>
                      </td>
                      <td className="whitespace-nowrap px-5 py-4 text-xs text-slate-500">
                        {formatDateTime(t.updatedAt)}
                      </td>
                      <td className="whitespace-nowrap px-5 py-4 text-right">
                        <button
                          onClick={() => openDetails(t)}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-800"
                        >
                          View
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      {/* Detail drawer/modal */}
      {selected && (
        <div className="fixed inset-0 z-40 flex justify-end" aria-modal="true" role="dialog">
          <div className="absolute inset-0 bg-slate-900/40" onClick={() => setSelected(null)} />
          <div className="relative flex h-full w-full max-w-2xl flex-col overflow-y-auto border-l border-slate-200 bg-white shadow-2xl">
            <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-slate-200 bg-white px-6 py-5">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="font-mono text-xl font-semibold text-slate-900">{selected.ticketId}</h2>
                  <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${statusBadgeClass(selected.status)}`}>
                    {selected.status}
                  </span>
                </div>
                <p className="mt-1 text-sm text-slate-500">
                  Created {formatDateTime(selected.createdAt)} &middot; Last updated {formatDateTime(selected.updatedAt)}
                </p>
              </div>
              <button
                onClick={() => setSelected(null)}
                className="rounded-lg border border-slate-200 p-2 text-slate-500 hover:bg-slate-50 hover:text-slate-800"
                aria-label="Close details"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/></svg>
              </button>
            </div>

            <div className="space-y-6 px-6 py-6">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <InfoField label="Customer name" value={selected.customerName} />
                <InfoField label="Phone number" value={selected.phoneNumber} />
                <InfoField label="Order / Invoice" value={selected.orderNumber} mono />
                <InfoField label="Window / door type" value={selected.windowType} />
                <InfoField label="Issue category" value={selected.issueCategory} />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Urgency</p>
                  <div className="mt-1.5">
                    <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${urgencyBadgeClass(selected.urgency)}`}>
                      {selected.urgency}
                    </span>
                  </div>
                </div>
              </div>

              <div className="border-t border-slate-200 pt-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Customer description</p>
                <div className="mt-2 rounded-lg border border-slate-200 bg-slate-50 p-4 text-sm leading-relaxed text-slate-700 whitespace-pre-wrap">
                  {selected.description}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 border-t border-slate-200 pt-5 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-500">Assigned technician</label>
                  <select
                    value={selected.assignedTechnician}
                    disabled={rowUpdating === selected.ticketId}
                    onChange={(e) => void patchTicket(selected.ticketId, { assignedTechnician: e.target.value })}
                    className="block w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-800 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 disabled:opacity-60"
                  >
                    <option value="Unassigned">Unassigned</option>
                    {TECHNICIANS.map((name) => (
                      <option key={name} value={name}>{name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-500">Ticket status</label>
                  <select
                    value={selected.status}
                    disabled={rowUpdating === selected.ticketId}
                    onChange={(e) => void patchTicket(selected.ticketId, { status: e.target.value })}
                    className={`block w-full rounded-lg border px-3 py-2.5 text-sm font-medium focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 disabled:opacity-60 ${statusSelectClass(selected.status)}`}
                  >
                    {STATUS_OPTIONS.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="border-t border-slate-200 pt-5">
                <div className="flex items-center justify-between gap-3">
                  <label htmlFor="technicianNote" className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Internal technician note
                  </label>
                  {noteSaved && <span className="text-xs font-medium text-emerald-700">Saved</span>}
                </div>
                <textarea
                  id="technicianNote"
                  rows={5}
                  value={noteDraft}
                  onChange={(e) => {
                    setNoteDraft(e.target.value);
                    setNoteSaved(false);
                  }}
                  placeholder="Add internal notes for the technician (visit details, parts ordered, customer availability, etc.)."
                  className="mt-2 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 shadow-sm focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                />
                <div className="mt-3 flex items-center justify-end gap-3">
                  <button
                    onClick={() => { setNoteDraft(selected.technicianNote || ""); setNoteSaved(false); }}
                    className="rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100"
                  >
                    Reset
                  </button>
                  <button
                    onClick={() => void handleSaveNote()}
                    disabled={savingNote}
                    className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-emerald-700 disabled:opacity-70"
                  >
                    {savingNote ? "Saving..." : "Save note"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function StatCard({
  label,
  value,
  tone,
  icon,
}: {
  label: string;
  value: number;
  tone: "slate" | "amber" | "violet" | "emerald";
  icon: "total" | "open" | "progress" | "resolved";
}) {
  const toneMap: Record<string, { bg: string; iconBg: string; iconText: string; value: string }> = {
    slate: { bg: "bg-white", iconBg: "bg-slate-100", iconText: "text-slate-700", value: "text-slate-900" },
    amber: { bg: "bg-white", iconBg: "bg-amber-50", iconText: "text-amber-700", value: "text-slate-900" },
    violet: { bg: "bg-white", iconBg: "bg-violet-50", iconText: "text-violet-700", value: "text-slate-900" },
    emerald: { bg: "bg-white", iconBg: "bg-emerald-50", iconText: "text-emerald-700", value: "text-slate-900" },
  };
  const t = toneMap[tone];
  return (
    <div className={`rounded-xl border border-slate-200 ${t.bg} p-5 shadow-sm`}>
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-slate-500">{label}</p>
          <p className={`mt-2 text-3xl font-semibold tracking-tight ${t.value}`}>{value}</p>
        </div>
        <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${t.iconBg} ${t.iconText}`}>
          {icon === "total" && (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/><path d="M9 12h.01M9 16h.01M13 12h5M13 16h4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/></svg>
          )}
          {icon === "open" && (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.6"/><path d="M12 7v5l3 2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/></svg>
          )}
          {icon === "progress" && (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M13 10V3L4 14h7v7l9-11h-7z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"/></svg>
          )}
          {icon === "resolved" && (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M9 12l2 2 4-5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/><circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.6"/></svg>
          )}
        </div>
      </div>
    </div>
  );
}

function InfoField({ label, value, mono }: { label: string; value: string; mono?: boolean }) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">{label}</p>
      <p className={`mt-1.5 text-sm text-slate-800 ${mono ? "font-mono" : ""}`}>{value}</p>
    </div>
  );
}

function statusSelectClass(status: string): string {
  switch (status) {
    case "Open":
      return "border-amber-200 bg-amber-50 text-amber-800";
    case "Technician Assigned":
      return "border-blue-200 bg-blue-50 text-blue-800";
    case "In Progress":
      return "border-violet-200 bg-violet-50 text-violet-800";
    case "Resolved":
      return "border-emerald-200 bg-emerald-50 text-emerald-800";
    default:
      return "border-slate-300 bg-white text-slate-800";
  }
}
