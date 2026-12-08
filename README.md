# Emerald Windows — Service Management & Warranty Ticket Portal

A complete, standalone service-ticket portal for **Emerald Windows**. Customers can raise and track window/door service requests without logging in, and the support team can manage tickets from a lightweight admin dashboard.

Built with **Next.js (App Router)**, **Tailwind CSS**, and **SQLite + Prisma** so it runs locally with no external cloud database.

---

## Features

### Public customer portal (`/`)
- **Raise a Service Ticket** form with:
  - Customer Name, Phone Number, Order/Invoice Number
  - Window Type (Sliding, Casement, Tilt & Turn, Bay Window, French Door)
  - Issue Category (Broken Glass, Jammed Sliding Track, Lock/Handle Repair, Water/Air Leakage, Alignment Issue)
  - Urgency (Low, Medium, High) and Issue Description
- On submit, the ticket is saved to the database, a unique readable Ticket ID is generated (starting from `EW-1001`), and a confirmation card is shown with a **Copy Ticket ID** button.
- **Track Ticket Status** section:
  - Search by Ticket ID (e.g., `EW-1001`)
  - Shows status badge (`Open`, `Technician Assigned`, `In Progress`, `Resolved`), assigned technician, window type, issue summary, and last updated date.
- Also available at `/track` (redirects to the tracking section on the home page).

### Admin & support dashboard (`/admin`)
- Simple login gate with demo credentials (shown on the login screen):
  - **Email:** `admin@emeraldwindows.com`
  - **Password:** `admin123`
- **Summary metrics:** Total Tickets, Open, In Progress, Resolved.
- **Ticket queue table:**
  - Filter pills by status (`All`, `Open`, `Technician Assigned`, `In Progress`, `Resolved`)
  - Search by Ticket ID or Customer Name
  - Inline dropdown to assign a field technician (`Rajesh Kumar`, `Arun V.`, `Suresh M.`, `Karthik R.`)
  - Inline dropdown to change ticket status
  - "View" drawer with full customer description and an internal technician note (saveable)

### Automatic seed data
On first run (when the database is empty), the app automatically seeds **8 realistic Emerald Windows service tickets** across different statuses so the dashboard looks active right away. You can also seed manually (see below).

---

## Tech stack

- **Next.js 14** (App Router) + **React 18** + **TypeScript**
- **Tailwind CSS** for styling
- **Prisma** ORM with **SQLite** (local file database at `prisma/dev.db`)
- No external services required

---

## Prerequisites

- **Node.js 18+** (recommended: Node 20 LTS)
- **npm** (comes with Node.js)

> If you don't have Node.js installed, download it from [https://nodejs.org](https://nodejs.org).

---

## Setup & run (local)

1. **Install dependencies**
   ```bash
   npm install
   ```
   > This also runs `prisma generate` automatically (via the `postinstall` script).

2. **Create the environment file**
   ```bash
   # Windows (PowerShell)
   Copy-Item .env.example .env

   # macOS / Linux
   cp .env.example .env
   ```
   The default `.env.example` already points to a local SQLite file (`prisma/dev.db`).

3. **Create the database and seed demo data**
   ```bash
   npm run setup
   ```
   This pushes the Prisma schema to a local SQLite database (`prisma/dev.db`) and inserts the 8 demo tickets.

   If you prefer to run the steps separately:
   ```bash
   npx prisma db push
   npm run db:seed
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

> **Note:** The app also auto-creates/seeds the database on first API access if it is empty, but running `npm run setup` is recommended for a clean first run.

---

## Demo credentials (admin)

| Field    | Value                        |
|----------|------------------------------|
| Email    | `admin@emeraldwindows.com`   |
| Password | `admin123`                   |

The credentials are also displayed on the admin login screen.

---

## Useful scripts

| Command            | Description                                      |
|--------------------|--------------------------------------------------|
| `npm run dev`      | Start the Next.js dev server                     |
| `npm run build`    | Create a production build                        |
| `npm run start`    | Run the production build                         |
| `npm run lint`     | Run ESLint                                       |
| `npm run setup`    | Push DB schema + seed demo tickets               |
| `npm run db:push`  | Push Prisma schema to the SQLite database        |
| `npm run db:seed`  | Seed the database with demo tickets              |

---

## Project structure

```
.
├── app/
│   ├── api/
│   │   └── tickets/
│   │       ├── route.ts            # GET (list) + POST (create ticket)
│   │       ├── [id]/route.ts       # GET/PATCH a single ticket (admin updates)
│   │       └── track/route.ts      # GET ticket by Ticket ID (public tracking)
│   ├── admin/
│   │   └── page.tsx                # Admin login + dashboard
│   ├── track/
│   │   └── page.tsx                # Redirects to /#track-ticket
│   ├── globals.css                 # Tailwind + base styles
│   ├── layout.tsx                  # Root layout & metadata
│   └── page.tsx                    # Public portal (raise + track)
├── components/
│   ├── site-header.tsx             # Brand mark, header, footer
│   ├── ticket-form.tsx             # "Raise a Service Ticket" form
│   └── track-ticket.tsx            # "Track Ticket Status" lookup
├── lib/
│   ├── constants.ts                # Shared constants, labels, helpers
│   ├── prisma.ts                   # Prisma client singleton
│   └── seed.ts                     # Auto-seed helper used by API routes
├── prisma/
│   ├── schema.prisma               # Database schema (SQLite)
│   └── seed.js                     # Manual seed script
├── .env.example                    # Example env file (copy to .env)
├── .gitignore
├── next.config.js
├── package.json
├── postcss.config.js
├── tailwind.config.ts
├── tsconfig.json
└── README.md
```

---

## Data model (Ticket)

| Field              | Description                                      |
|--------------------|--------------------------------------------------|
| `ticketId`         | Readable ID (e.g., `EW-1001`)                    |
| `customerName`     | Customer name                                    |
| `phoneNumber`      | Contact number                                   |
| `orderNumber`      | Order/Invoice number (e.g., `ORD-2045`)          |
| `windowType`       | Sliding / Casement / Tilt & Turn / Bay / French  |
| `issueCategory`    | Issue category                                   |
| `urgency`          | Low / Medium / High                              |
| `description`      | Customer-reported issue details                  |
| `status`           | Open / Technician Assigned / In Progress / Resolved |
| `assignedTechnician` | Assigned field technician name                 |
| `technicianNote`   | Internal note for technicians                    |
| `createdAt` / `updatedAt` | Timestamps                             |

---

## Notes

- The admin login is a **demo-only** hardcoded gate (no real authentication backend). For production use, replace it with proper auth.
- The SQLite database file (`prisma/dev.db`) is created locally and is ignored by git.
- The `.env` file is gitignored; copy `.env.example` to `.env` before running the app.

---

## License

Internal demo project for Emerald Windows.
