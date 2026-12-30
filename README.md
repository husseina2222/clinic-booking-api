# Clinic Booking API

API for Dr. Rana's dental clinic in Jounieh. It prevents double bookings.

## Run

```bash
npm install
npm run dev
```

Open http://localhost:3000/api/appointments

## Endpoints

| Method | URL | What it does | Success |
|---|---|---|---|
| GET | /api/appointments | List all | 200 |
| POST | /api/appointments | Book a new one | 201 |
| GET | /api/appointments/[id] | Show one | 200 |
| PATCH | /api/appointments/[id] | Change the status | 200 |
| DELETE | /api/appointments/[id] | Remove it | 204 |

Errors: 400 missing or invalid field, 404 ID not found, 409 slot taken.

## Example body for POST

```json
{ "patient": "Rami Khoury", "service": "Checkup", "date": "2027-01-06", "time": "09:00" }
```

## Notes

- No database. Data is kept in `lib/appointments.ts` and resets on restart.
- A cancelled appointment does not block its slot.