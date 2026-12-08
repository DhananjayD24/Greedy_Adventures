import { prisma } from "@/lib/prisma";
import { bookingRequestSchema } from "@/lib/chat-contracts";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid booking request." }, { status: 400 });
  }

  const parsed = bookingRequestSchema.safeParse(body);
  if (!parsed.success) {
    return Response.json(
      { error: parsed.error.issues[0]?.message ?? "Check your booking details." },
      { status: 400 },
    );
  }

  const {
    bookingDate: dateString,
    guestCount,
    guestName,
    guestEmail,
    packageOptionId,
    expectedPriceAmount,
    currencyCode,
  } = parsed.data;
  const bookingDate = new Date(`${dateString}T00:00:00.000Z`);
  const today = new Date();
  today.setUTCHours(0, 0, 0, 0);

  if (
    Number.isNaN(bookingDate.getTime()) ||
    bookingDate.toISOString().slice(0, 10) !== dateString ||
    bookingDate < today
  ) {
    return Response.json(
      { error: "Choose a valid date from today onward." },
      { status: 400 },
    );
  }

  try {
    const option = await prisma.packageOption.findFirst({
      where: {
        id: packageOptionId,
        isActive: true,
        package: { isActive: true },
      },
      include: {
        package: {
          select: {
            id: true,
            title: true,
            destination: { select: { name: true } },
          },
        },
      },
    });

    if (!option) {
      return Response.json(
        { error: "That package option is no longer available." },
        { status: 404 },
      );
    }

    if (
      !option.priceAmount.equals(expectedPriceAmount) ||
      option.currencyCode !== currencyCode
    ) {
      return Response.json(
        { error: "The price changed. Please review the latest package details." },
        { status: 409 },
      );
    }

    const quotedPriceAmount =
      option.pricingUnit.toLowerCase() === "per person"
        ? option.priceAmount.mul(guestCount)
        : option.priceAmount;
    const booking = await prisma.booking.create({
      data: {
        packageId: option.package.id,
        packageOptionId: option.id,
        bookingDate,
        guestCount,
        guestName,
        guestEmail,
        quotedPriceAmount,
        quotedCurrencyCode: option.currencyCode,
        status: "pending",
      },
      select: { id: true, status: true, bookingDate: true },
    });

    return Response.json(
      {
        id: booking.id,
        status: booking.status,
        bookingDate: dateString,
        packageTitle: option.package.title,
        destinationName: option.package.destination.name,
        guestCount,
        quotedPriceAmount: quotedPriceAmount.toString(),
        currencyCode: option.currencyCode,
      },
      { status: 201 },
    );
  } catch {
    console.error("[booking] request could not be saved");
    return Response.json(
      { error: "We couldn't save your request. Please try again or contact our team." },
      { status: 500 },
    );
  }
}
