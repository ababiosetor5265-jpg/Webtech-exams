import { auth } from "@/auth";
import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { listingId } = await req.json();
  if (!listingId) {
    return NextResponse.json({ error: "Listing ID required" }, { status: 400 });
  }

  try {
    const listing = await prisma.listing.findUnique({
      where: { id: listingId },
      include: { user: true },
    });

    if (!listing) {
      return NextResponse.json({ error: "Listing not found" }, { status: 404 });
    }

    // Don't notify self
    if (listing.userId === (session.user as any).id) {
      return NextResponse.json({ error: "Cannot express interest in own listing" }, { status: 400 });
    }

    // Create notification
    await prisma.notification.create({
      data: {
        type: "INTEREST",
        message: `${session.user.name} is interested in your listing: "${listing.title}"`,
        listingId: listing.id,
        senderId: (session.user as any).id,
        receiverId: listing.userId,
      },
    });

    return NextResponse.json({ message: "Interest sent" }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
