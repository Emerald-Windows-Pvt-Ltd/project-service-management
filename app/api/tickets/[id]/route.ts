import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { ensureSeeded } from "@/lib/seed";
import { STATUSES, TECHNICIANS } from "@/lib/constants";

export const dynamic = "force-dynamic";

function normalizeId(raw: string) {
  return raw.trim().toUpperCase();
}

export async function GET(
  _request: Request,
  { params }: { params: { id: string } }
) {
  try {
    await ensureSeeded();
    const ticketId = normalizeId(params.id);
    const ticket = await prisma.ticket.findUnique({
      where: { ticketId },
    });
    if (!ticket) {
      return NextResponse.json({ error: "Ticket not found." }, { status: 404 });
    }
    return NextResponse.json({ ticket });
  } catch (error) {
    console.error("GET /api/tickets/[id] error:", error);
    return NextResponse.json(
      { error: "Failed to fetch ticket." },
      { status: 500 }
    );
  }
}

export async function PATCH(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    await ensureSeeded();
    const ticketId = normalizeId(params.id);
    const body = await request.json();
    const { status, assignedTechnician, technicianNote } = body ?? {};

    const data: {
      status?: string;
      assignedTechnician?: string;
      technicianNote?: string;
    } = {};

    if (status !== undefined) {
      if (!STATUSES.includes(status)) {
        return NextResponse.json({ error: "Invalid status." }, { status: 400 });
      }
      data.status = status;
    }

    if (assignedTechnician !== undefined) {
      const allowed = ["Unassigned", ...TECHNICIANS];
      if (!allowed.includes(assignedTechnician)) {
        return NextResponse.json(
          { error: "Invalid technician." },
          { status: 400 }
        );
      }
      data.assignedTechnician = assignedTechnician;
      // If assigning a technician while status is Open, bump to Technician Assigned
      if (assignedTechnician !== "Unassigned" && !data.status) {
        const existing = await prisma.ticket.findUnique({ where: { ticketId } });
        if (existing && existing.status === "Open") {
          data.status = "Technician Assigned";
        }
      }
    }

    if (technicianNote !== undefined) {
      if (typeof technicianNote !== "string") {
        return NextResponse.json(
          { error: "Invalid technician note." },
          { status: 400 }
        );
      }
      data.technicianNote = technicianNote;
    }

    if (Object.keys(data).length === 0) {
      return NextResponse.json(
        { error: "No valid fields to update." },
        { status: 400 }
      );
    }

    const ticket = await prisma.ticket.update({
      where: { ticketId },
      data,
    });

    return NextResponse.json({ ticket });
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : String(error);
    if (msg.includes("Record to update not found")) {
      return NextResponse.json({ error: "Ticket not found." }, { status: 404 });
    }
    console.error("PATCH /api/tickets/[id] error:", error);
    return NextResponse.json(
      { error: "Failed to update ticket." },
      { status: 500 }
    );
  }
}
