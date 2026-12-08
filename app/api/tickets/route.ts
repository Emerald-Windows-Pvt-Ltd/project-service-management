import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { ensureSeeded, getNextTicketId } from "@/lib/seed";
import {
  ISSUE_CATEGORIES,
  URGENCY_LEVELS,
  WINDOW_TYPES,
} from "@/lib/constants";

export const dynamic = "force-dynamic";

function isNonEmptyString(v: unknown): v is string {
  return typeof v === "string" && v.trim().length > 0;
}

export async function GET() {
  try {
    await ensureSeeded();
    const tickets = await prisma.ticket.findMany({
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json({ tickets });
  } catch (error) {
    console.error("GET /api/tickets error:", error);
    return NextResponse.json(
      { error: "Failed to fetch tickets." },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    await ensureSeeded();
    const body = await request.json();

    const {
      customerName,
      phoneNumber,
      orderNumber,
      windowType,
      issueCategory,
      urgency,
      description,
    } = body ?? {};

    // Basic validation
    const required: [string, unknown][] = [
      ["customerName", customerName],
      ["phoneNumber", phoneNumber],
      ["orderNumber", orderNumber],
      ["windowType", windowType],
      ["issueCategory", issueCategory],
      ["urgency", urgency],
      ["description", description],
    ];
    for (const [field, value] of required) {
      if (!isNonEmptyString(value)) {
        return NextResponse.json(
          { error: `Field "${field}" is required.` },
          { status: 400 }
        );
      }
    }

    if (!WINDOW_TYPES.includes(windowType)) {
      return NextResponse.json({ error: "Invalid window type." }, { status: 400 });
    }
    if (!ISSUE_CATEGORIES.includes(issueCategory)) {
      return NextResponse.json({ error: "Invalid issue category." }, { status: 400 });
    }
    if (!URGENCY_LEVELS.includes(urgency)) {
      return NextResponse.json({ error: "Invalid urgency level." }, { status: 400 });
    }

    const phoneClean = String(phoneNumber).trim();
    if (phoneClean.length < 7) {
      return NextResponse.json(
        { error: "Please enter a valid phone number." },
        { status: 400 }
      );
    }

    // Generate a unique ticket ID (retry a couple times in case of race)
    let ticket;
    for (let attempt = 0; attempt < 3; attempt++) {
      const ticketId = await getNextTicketId();
      try {
        ticket = await prisma.ticket.create({
          data: {
            ticketId,
            customerName: String(customerName).trim(),
            phoneNumber: phoneClean,
            orderNumber: String(orderNumber).trim().toUpperCase(),
            windowType,
            issueCategory,
            urgency,
            description: String(description).trim(),
            status: "Open",
            assignedTechnician: "Unassigned",
            technicianNote: "",
          },
        });
        break;
      } catch (err: unknown) {
        // Unique constraint collision on ticketId - retry
        const msg = err instanceof Error ? err.message : String(err);
        if (msg.includes("Unique constraint") && attempt < 2) {
          continue;
        }
        throw err;
      }
    }

    if (!ticket) {
      return NextResponse.json(
        { error: "Could not generate a ticket ID. Please try again." },
        { status: 500 }
      );
    }

    return NextResponse.json({ ticket }, { status: 201 });
  } catch (error) {
    console.error("POST /api/tickets error:", error);
    return NextResponse.json(
      { error: "Failed to create ticket. Please try again." },
      { status: 500 }
    );
  }
}
