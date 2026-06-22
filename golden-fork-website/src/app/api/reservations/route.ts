import { NextRequest, NextResponse } from "next/server";

interface ReservationPayload {
  name: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  specialRequests?: string;
}

function validatePayload(
  body: unknown
): { data: ReservationPayload } | { error: string } {
  if (!body || typeof body !== "object") {
    return { error: "Request body must be a JSON object" };
  }

  const { name, phone, date, time, guests } = body as Record<string, unknown>;

  if (typeof name !== "string" || !name.trim()) {
    return { error: "Name is required" };
  }
  if (typeof phone !== "string" || !phone.trim()) {
    return { error: "Phone number is required" };
  }
  if (typeof date !== "string" || !date) {
    return { error: "Date is required" };
  }
  if (typeof time !== "string" || !time) {
    return { error: "Time is required" };
  }
  if (typeof guests !== "number" || guests < 1 || !Number.isFinite(guests)) {
    return { error: "Guests must be a positive number" };
  }

  return {
    data: {
      name: name.trim(),
      phone: phone.trim(),
      date,
      time,
      guests,
      specialRequests:
        typeof (body as Record<string, unknown>).specialRequests === "string"
          ? ((body as Record<string, unknown>).specialRequests as string).trim()
          : undefined,
    },
  };
}

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON in request body" },
      { status: 400 }
    );
  }

  const result = validatePayload(body);

  if ("error" in result) {
    return NextResponse.json({ error: result.error }, { status: 400 });
  }

  try {
    // Placeholder: persist reservation via database or external service.
    // For now, log and acknowledge the reservation.
    console.info("Reservation received:", result.data);

    return NextResponse.json(
      {
        message: "Reservation submitted successfully",
        reservation: result.data,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Failed to process reservation:", error);
    return NextResponse.json(
      { error: "Internal server error while processing your reservation" },
      { status: 500 }
    );
  }
}
