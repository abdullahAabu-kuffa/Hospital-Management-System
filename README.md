# Hospital Management System

A MySQL database for a hospital: departments, doctors, staff, patients, appointments, medical records, billing, and room assignments.

## Requirements

- MySQL 8.0 (the original database was created with 8.0.41)
- A MySQL client, such as the `mysql` command line tool or the SQLTools extension for VS Code

## Setup

From the project folder, create the tables and then load the sample data:

```bash
mysql -u root -p -e "source schema.sql"
mysql -u root -p -e "source data.sql"
```

This creates a database named `demo`. Run each script only once. All the sample data is made up.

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

## Recovering data from the `.ibd` files

The `demo/` folder holds the InnoDB data files of the original database. To read their data, import them into a separate database named `demo_recover`.

1. If the `demo` database doesn't exist yet, run `schema.sql`. Then run `recover_1_prepare.sql`. It creates `demo_recover` with empty tables, removes their data files, and shows your MySQL version and data folder.
2. Copy the `.ibd` files from `demo/` into the `demo_recover` folder inside that data folder. Copy them rather than moving them, so you keep the originals. The MySQL server needs permission to read and write the copies.
3. Run `recover_2_import.sql`. A warning about a missing `.cfg` file is expected.

`recover_1_prepare.sql` stops with an error if `demo_recover` already exists.

## Project files

| File                      | Purpose                                      |
| ------------------------- | -------------------------------------------- |
| `schema.sql`              | Creates the `demo` database and its tables   |
| `data.sql`                | Loads the sample data                        |
| `recover_1_prepare.sql`   | Prepares `demo_recover` for the import       |
| `recover_2_import.sql`    | Imports the copied `.ibd` files              |
| `MySQL local.session.sql` | Practice queries, mostly commented out       |
| `Hospital.session.sql`    | Scratch queries against `demo_recover`       |
| `demo/`                   | Original InnoDB data files                   |
