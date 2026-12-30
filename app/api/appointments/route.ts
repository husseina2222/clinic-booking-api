import { appointments,Appointment } from "@/lib/appointments";
export  function GET(){
    return Response.json(appointments);
}
export async function POST(request:Request) {
    const body=await request.json().catch(() => null);
    if (!body?.patient || !body.service || !body.date || !body.time) {
  return Response.json({ error: "A field is missing" }, { status: 400 });
}
const taken = appointments.some(
  (a) => a.date === body.date && a.time === body.time && a.status !== "cancelled"
);
if (taken) {
  return Response.json({ error: "The slot is taken" }, { status: 409 });
}
    const newAppointment:Appointment={
        id:Math.max(0, ...appointments.map((a) => a.id)) + 1,
        patient:body.patient,
          service: body.service,
          date: body.date, 
          time: body.time, 
          status: "pending",
    }
    appointments.push(newAppointment);

    return Response.json(newAppointment, { status: 201 });

    
}