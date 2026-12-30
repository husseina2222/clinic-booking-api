export type Status = "pending" | "confirmed" | "cancelled";

export type Appointment = {
  id: number;
  patient: string;
  service: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:MM
  status: Status;
};

export const appointments: Appointment[] = [
  { id: 1, patient: "Maya Haddad", service: "Cleaning", date: "2027-01-05", time: "10:00", status: "pending" },
  { id: 2, patient: "Karim Nassar", service: "Filling", date: "2027-01-05", time: "11:00", status: "confirmed" },
];