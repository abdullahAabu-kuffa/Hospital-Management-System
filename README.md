# Hospital Management System

A MySQL database for a hospital: departments, doctors, staff, patients, appointments, medical records, billing, and room assignments.

## Requirements

- MySQL 8.0 (the original database was created with 8.0.41)
- A MySQL client, such as the `mysql` command line tool or the SQLTools extension for VS Code

## Setup

From the project folder, create the tables and then load the sample data:

```bash
mysql -u root -p -e "source database/schema.sql"
mysql -u root -p -e "source database/data.sql"
```

This creates a database named `demo`. Run each script only once. All the sample data is made up.

## Run with Docker

Docker Compose starts the API and MySQL 8.0.41 together. It initializes the database from
`database/schema.sql`, `database/data.sql`, and `database/views.sql`.

For complete setup, run, stop, reset, and troubleshooting instructions, see
[DOCKER.md](DOCKER.md).

1. Copy the example environment file:

   ```bash
   cp .env.example .env
   ```

2. Change the passwords in `.env`, then start the services:

   ```bash
   docker compose up --build
   ```

3. Open `http://localhost:3000/patients` to verify the API.

The API is available on `API_PORT` (default `3000`) and MySQL on `MYSQL_PORT` (default `3307`)
to avoid conflicting with a locally installed MySQL server on port `3306`.
To stop the containers, run `docker compose down`. To remove the database volume and start from
fresh sample data, run `docker compose down -v`.

## Database structure

| Table              | Contents                           | Links to              |
| ------------------ | ---------------------------------- | --------------------- |
| `departments`      | Hospital departments               |                       |
| `patients`         | Patient details and blood group    |                       |
| `rooms`            | Room number, type, and capacity    |                       |
| `doctors`          | Doctors and their specialties      | `departments`         |
| `staff`            | Other employees and their roles    | `departments`         |
| `appointments`     | Appointment date, reason, status   | `patients`, `doctors` |
| `medical_records`  | Diagnosis, treatment, prescription | `patients`, `doctors` |
| `billing`          | Bill amount and payment status     | `patients`            |
| `room_assignments` | Which patient was in which room    | `rooms`, `patients`   |

Rules enforced by the database:

- Department names and room numbers are unique.
- Phone numbers are unique within `patients`, `doctors`, and `staff`.
- A patient's blood group, if given, must be one of `A+`, `A-`, `B+`, `B-`, `O+`, `O-`, `AB+`, `AB-`.
- `patient_id` is not auto-incremented, so you must provide it when adding a patient.

`schema.sql` does not include views or stored procedures.

## Example queries

Run `USE demo;` first.

Available rooms:

```sql
SELECT room_number, room_type, capacity
FROM rooms
WHERE is_available = TRUE;
```

Each patient's latest visit:

```sql
SELECT p.name, MAX(mr.visit_date) AS latest_visit
FROM patients p
JOIN medical_records mr ON mr.patient_id = p.patient_id
GROUP BY p.patient_id, p.name;
```

Unpaid and pending bills:

```sql
SELECT p.name, b.total_amount, b.bill_date, b.payment_status
FROM billing b
JOIN patients p ON p.patient_id = b.patient_id
WHERE b.payment_status IN ('Unpaid', 'Pending');
```

## Project files

| File                      | Purpose                                      |
| ------------------------- | -------------------------------------------- |
| `database/schema.sql`     | Creates the `demo` database and its tables   |
| `database/data.sql`       | Loads the sample data                        |
| `database/views.sql`      | Creates the `Billing_Summary` view           |
| `backend/src/`             | Node.js and Express API source               |
| `backend/`                 | Backend package, Dockerfile, and dependencies |
| `MySQL local.session.sql` | Practice queries, mostly commented out       |
| `Hospital.session.sql`    | Scratch queries against `demo`               |
