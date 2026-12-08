import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { ensureSeeded } from "@/lib/seed";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  try {
    await ensureSeeded();
    const { searchParams } = new URL(request.url);
    const id = (searchParams.get("id") || "").trim().toUpperCase();

    if (!id) {
      return NextResponse.json(
        { error: "Please provide a ticket ID." },
        { status: 400 }
      );
    }

    const ticket = await prisma.ticket.findUnique({
      where: { ticketId: id },
    });

    if (!ticket) {
      return NextResponse.json(
        { error: `No ticket found for ID "${id}". Please check the ID and try again.` },
        { status: 404 }
      );
    }

    return NextResponse.json({ ticket });
  } catch (error) {
    console.error("GET /api/tickets/track error:", error);
    return NextResponse.json(
      { error: "Failed to look up ticket." },
      { status: 500 }
    );
  }
}
