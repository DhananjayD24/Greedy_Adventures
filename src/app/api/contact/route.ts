import { contactRequestSchema } from "@/lib/chat-contracts";
import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid callback request." }, { status: 400 });
  }

  const parsed = contactRequestSchema.safeParse(body);
  if (!parsed.success) {
    return Response.json(
      { error: parsed.error.issues[0]?.message ?? "Check your contact details." },
      { status: 400 },
    );
  }

  try {
    const saved = await prisma.contactRequest.create({
      data: parsed.data,
      select: { id: true },
    });

    return Response.json({ id: saved.id }, { status: 201 });
  } catch {
    console.error("[contact] callback request could not be saved");
    return Response.json(
      { error: "We couldn't save your request. Please try again or call us." },
      { status: 500 },
    );
  }
}
