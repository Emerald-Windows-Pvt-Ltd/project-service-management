export const WINDOW_TYPES = [
  "Sliding",
  "Casement",
  "Tilt & Turn",
  "Bay Window",
  "French Door",
] as const;

export const ISSUE_CATEGORIES = [
  "Broken Glass",
  "Jammed Sliding Track",
  "Lock/Handle Repair",
  "Water/Air Leakage",
  "Alignment Issue",
] as const;

export const URGENCY_LEVELS = ["Low", "Medium", "High"] as const;

export const STATUSES = [
  "Open",
  "Technician Assigned",
  "In Progress",
  "Resolved",
] as const;

export type TicketStatus = (typeof STATUSES)[number];

export const TECHNICIANS = [
  "Rajesh Kumar",
  "Arun V.",
  "Suresh M.",
  "Karthik R.",
] as const;

export const ADMIN_EMAIL = "admin@emeraldwindows.com";
export const ADMIN_PASSWORD = "admin123";

export function formatDate(value: string | Date): string {
  const d = new Date(value);
  return d.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export function formatDateTime(value: string | Date): string {
  const d = new Date(value);
  return d.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function statusBadgeClass(status: string): string {
  switch (status) {
    case "Open":
      return "bg-amber-50 text-amber-700 ring-amber-200";
    case "Technician Assigned":
      return "bg-blue-50 text-blue-700 ring-blue-200";
    case "In Progress":
      return "bg-violet-50 text-violet-700 ring-violet-200";
    case "Resolved":
      return "bg-emerald-50 text-emerald-700 ring-emerald-200";
    default:
      return "bg-slate-100 text-slate-700 ring-slate-200";
  }
}

export function urgencyBadgeClass(urgency: string): string {
  switch (urgency) {
    case "High":
      return "bg-rose-50 text-rose-700 ring-rose-200";
    case "Medium":
      return "bg-amber-50 text-amber-700 ring-amber-200";
    case "Low":
      return "bg-slate-100 text-slate-600 ring-slate-200";
    default:
      return "bg-slate-100 text-slate-600 ring-slate-200";
  }
}
