import { appointments, type Status } from "@/lib/appointments";

type Context = { params: Promise<{ id: string }> };

export async function GET(request: Request, { params }: Context) {
  const { id } = await params;
  const appointment = appointments.find((a) => a.id === Number(id));

  if (!appointment) {
    return Response.json({ error: "Not found" }, { status: 404 });
  }

  return Response.json(appointment);
}

export async function PATCH(request: Request, { params }: Context) {
  const { id } = await params;
  const appointment = appointments.find((a) => a.id === Number(id));

  if (!appointment) {
    return Response.json({ error: "Not found" }, { status: 404 });
  }

  const body = await request.json().catch(() => null);
  const allowed: Status[] = ["pending", "confirmed", "cancelled"];

  if (!allowed.includes(body?.status)) {
    return Response.json({ error: "Status is missing or invalid" }, { status: 400 });
  }

  const taken = appointments.some(
    (a) =>
      a.id !== appointment.id &&
      a.date === appointment.date &&
      a.time === appointment.time &&
      a.status !== "cancelled"
  );

  if (body.status !== "cancelled" && taken) {
    return Response.json({ error: "The slot is taken" }, { status: 409 });
  }

  appointment.status = body.status;
  return Response.json(appointment);
}

export async function DELETE(request: Request, { params }: Context) {
  const { id } = await params;
  const index = appointments.findIndex((a) => a.id === Number(id));

  if (index === -1) {
    return Response.json({ error: "Not found" }, { status: 404 });
  }

  appointments.splice(index, 1);
  return new Response(null, { status: 204 });
}