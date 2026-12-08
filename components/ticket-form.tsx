"use client";

import { useState } from "react";
import {
  ISSUE_CATEGORIES,
  URGENCY_LEVELS,
  WINDOW_TYPES,
} from "@/lib/constants";

type FormState = {
  customerName: string;
  phoneNumber: string;
  orderNumber: string;
  windowType: string;
  issueCategory: string;
  urgency: string;
  description: string;
};

const initial: FormState = {
  customerName: "",
  phoneNumber: "",
  orderNumber: "",
  windowType: "",
  issueCategory: "",
  urgency: "Medium",
  description: "",
};

export default function TicketForm() {
  const [form, setForm] = useState<FormState>(initial);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [createdTicketId, setCreatedTicketId] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/tickets", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Something went wrong.");
      }
      setCreatedTicketId(data.ticket.ticketId);
      setForm(initial);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setSubmitting(false);
    }
  }

  async function copyId() {
    if (!createdTicketId) return;
    try {
      await navigator.clipboard.writeText(createdTicketId);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback
      const ta = document.createElement("textarea");
      ta.value = createdTicketId;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }

  if (createdTicketId) {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-white p-6 shadow-card sm:p-8">
        <div className="mx-auto max-w-xl text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M20 7L9.5 17.5 4 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <p className="text-sm font-semibold uppercase tracking-wider text-emerald-700">
            Ticket raised successfully
          </p>
          <h3 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900">
            We&apos;re on it.
          </h3>
          <p className="mt-2 text-sm text-slate-600">
            Your service request has been registered. Keep this Ticket ID handy to track the status of your request.
          </p>

          <div className="mx-auto mt-6 max-w-sm rounded-xl border border-emerald-200 bg-emerald-50/60 px-5 py-5">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-800/70">
              Your Ticket ID
            </p>
            <p className="mt-2 font-mono text-3xl font-bold tracking-tight text-emerald-800">
              {createdTicketId}
            </p>
            <button
              type="button"
              onClick={copyId}
              className="mt-4 inline-flex items-center gap-2 rounded-lg border border-emerald-300 bg-white px-4 py-2 text-sm font-medium text-emerald-800 transition hover:bg-emerald-50"
            >
              {copied ? (
                <>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20 7L9.5 17.5 4 12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  Copied!
                </>
              ) : (
                <>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="9" y="9" width="10" height="10" rx="2" stroke="currentColor" strokeWidth="1.6"/><path d="M7 15H6a2 2 0 01-2-2V6a2 2 0 012-2h7a2 2 0 012 2v1" stroke="currentColor" strokeWidth="1.6"/></svg>
                  Copy Ticket ID
                </>
              )}
            </button>
          </div>

          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={`#track-ticket`}
              onClick={() => {
                // store for convenience
                try { sessionStorage.setItem("lastTicketId", createdTicketId); } catch {}
              }}
              className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700"
            >
              Track this ticket
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14m-6-5 5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </a>
            <button
              type="button"
              onClick={() => {
                setCreatedTicketId(null);
                setCopied(false);
              }}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-5 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
            >
              Raise another ticket
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card sm:p-8"
    >
      <div className="mb-6">
        <p className="text-sm font-semibold text-emerald-700">Service request</p>
        <h2 className="mt-1 text-2xl font-semibold tracking-tight text-slate-900">
          Raise a service ticket
        </h2>
        <p className="mt-2 text-sm text-slate-600">
          Tell us what&apos;s wrong and we&apos;ll assign a technician to help. All fields are required.
        </p>
      </div>

      {error && (
        <div className="mb-5 rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="customerName" className="mb-1.5 block text-sm font-medium text-slate-700">
            Customer name <span className="text-rose-500">*</span>
          </label>
          <input
            id="customerName"
            name="customerName"
            required
            value={form.customerName}
            onChange={(e) => update("customerName", e.target.value)}
            placeholder="e.g. Priya Sharma"
            className="block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 shadow-sm transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
          />
        </div>

        <div>
          <label htmlFor="phoneNumber" className="mb-1.5 block text-sm font-medium text-slate-700">
            Phone number <span className="text-rose-500">*</span>
          </label>
          <input
            id="phoneNumber"
            name="phoneNumber"
            required
            type="tel"
            value={form.phoneNumber}
            onChange={(e) => update("phoneNumber", e.target.value)}
            placeholder="e.g. +91 98765 43210"
            className="block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 shadow-sm transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
          />
        </div>

        <div>
          <label htmlFor="orderNumber" className="mb-1.5 block text-sm font-medium text-slate-700">
            Order / Invoice number <span className="text-rose-500">*</span>
          </label>
          <input
            id="orderNumber"
            name="orderNumber"
            required
            value={form.orderNumber}
            onChange={(e) => update("orderNumber", e.target.value)}
            placeholder="e.g. ORD-2045"
            className="block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 shadow-sm transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
          />
          <p className="mt-1.5 text-xs text-slate-500">Find this on your Emerald Windows invoice or order confirmation.</p>
        </div>

        <div>
          <label htmlFor="windowType" className="mb-1.5 block text-sm font-medium text-slate-700">
            Window / door type <span className="text-rose-500">*</span>
          </label>
          <select
            id="windowType"
            name="windowType"
            required
            value={form.windowType}
            onChange={(e) => update("windowType", e.target.value)}
            className="block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 shadow-sm transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
          >
            <option value="">Select a type...</option>
            {WINDOW_TYPES.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="issueCategory" className="mb-1.5 block text-sm font-medium text-slate-700">
            Issue category <span className="text-rose-500">*</span>
          </label>
          <select
            id="issueCategory"
            name="issueCategory"
            required
            value={form.issueCategory}
            onChange={(e) => update("issueCategory", e.target.value)}
            className="block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 shadow-sm transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
          >
            <option value="">Select an issue...</option>
            {ISSUE_CATEGORIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="urgency" className="mb-1.5 block text-sm font-medium text-slate-700">
            Urgency <span className="text-rose-500">*</span>
          </label>
          <select
            id="urgency"
            name="urgency"
            required
            value={form.urgency}
            onChange={(e) => update("urgency", e.target.value)}
            className="block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 shadow-sm transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
          >
            {URGENCY_LEVELS.map((u) => (
              <option key={u} value={u}>{u}</option>
            ))}
          </select>
          <p className="mt-1.5 text-xs text-slate-500">Choose &quot;High&quot; for safety issues or active leaks.</p>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="description" className="mb-1.5 block text-sm font-medium text-slate-700">
            Describe the issue <span className="text-rose-500">*</span>
          </label>
          <textarea
            id="description"
            name="description"
            required
            rows={4}
            value={form.description}
            onChange={(e) => update("description", e.target.value)}
            placeholder="Please describe the issue, when it started, and any details that will help our technician (location of the window, sounds, leaks, etc.)."
            className="block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 shadow-sm transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
          />
        </div>
      </div>

      <div className="mt-6 flex flex-col-reverse items-stretch gap-3 border-t border-slate-100 pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-slate-500">
          By submitting, you agree to be contacted by Emerald Windows regarding this service request.
        </p>
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {submitting ? (
            <>
              <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity="0.25" strokeWidth="2" />
                <path d="M21 12a9 9 0 00-9-9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
              Submitting...
            </>
          ) : (
            <>
              Submit ticket
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14m-6-5 5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </>
          )}
        </button>
      </div>
    </form>
  );
}
