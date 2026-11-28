# Team Guide: Learn the Whole Project

This guide is for new team members. Follow it from top to bottom. Plan about half a day.

For a short reference, see [README.md](README.md).

## 1. What is this project?

It is a **MySQL database** for a hospital. It stores departments, doctors, staff, patients, appointments, medical records, bills, and rooms.

It is **only a database**. There is no website, app, or backend code. All the sample data is made up.

## 2. The files, in reading order

| Order | File                      | What you learn from it                              |
| ----- | ------------------------- | --------------------------------------------------- |
| 1     | `README.md`               | Short overview                                      |
| 2     | `schema.sql`              | Tables, columns, keys, and rules                    |
| 3     | `data.sql`                | What real rows look like                            |
| 4     | `MySQL local.session.sql` | Practice queries (read section 7 first)             |
| 5     | `recover_1_prepare.sql`   | First step of data recovery                         |
| 6     | `recover_2_import.sql`    | Last step of data recovery                          |
| -     | `Hospital.session.sql`    | Scratch queries on the recovered database           |
| -     | `demo/`                   | Binary data files. Do not open or edit them         |

## 3. Setup

You need **MySQL 8.0** and a client: the `mysql` command line tool, or the **SQLTools** extension for VS Code (with its MySQL driver).

1. Get the code:

   ```bash
   git clone https://github.com/abdullahAabu-kuffa/Hospital-Management-System.git
   cd Hospital-Management-System
   ```

   If `schema.sql` is missing, the newest work is not in `main` yet. Run `git switch add-schema-and-recovery-scripts`.

2. Create the tables, then load the data:

   ```bash
   mysql -u root -p -e "source schema.sql"
   mysql -u root -p -e "source data.sql"
   ```

   Run each script **once**. A second run fails because the tables and rows already exist.

3. Check that it works:

   ```sql
   USE demo;
   SHOW TABLES;                       -- 9 tables
   SELECT COUNT(*) FROM patients;     -- 10
   ```

**SQLTools users:** create your own connection with your own password. Never commit a password to Git.

**To start again:** `DROP DATABASE demo;` and repeat step 2. This deletes everything in `demo`, including your own changes, so use it only on your own computer.

## 4. The tables

**PK** = primary key (identifies one row). **FK** = foreign key (points to a row in another table).

| Table              | One row is                    | Columns |
| ------------------ | ----------------------------- | ------- |
| `departments`      | a department                  | `department_id` PK, `name` |
| `patients`         | a patient                     | `patient_id` PK, `name`, `gender`, `phone`, `address`, `blood_group`, `dob`, `created_at` |
| `rooms`            | a room                        | `room_id` PK, `room_number`, `room_type`, `capacity`, `is_available` |
| `doctors`          | a doctor                      | `doctor_id` PK, `name`, `specialty`, `phone`, `email`, `department_id` FK |
| `staff`            | an employee who is not listed as a doctor | `staff_id` PK, `name`, `role`, `phone`, `email`, `department_id` FK |
| `appointments`     | a booking                     | `appointment_id` PK, `patient_id` FK, `doctor_id` FK, `appointment_date`, `reason`, `status` |
| `medical_records`  | the result of a visit         | `record_id` PK, `patient_id` FK, `doctor_id` FK, `visit_date`, `diagnosis`, `treatment`, `prescription` |
| `billing`          | a bill                        | `bill_id` PK, `patient_id` FK, `total_amount`, `bill_date`, `payment_status` |
| `room_assignments` | a patient's stay in a room    | `assignment_id` PK, `room_id` FK, `patient_id` FK, `assigned_date`, `released_date` |

### Relationships

GitHub shows this as a diagram. In VS Code, you may need a Mermaid preview extension.

```mermaid
erDiagram
    departments ||--o{ doctors : has
    departments ||--o{ staff : has
    patients ||--o{ appointments : books
    doctors ||--o{ appointments : attends
    patients ||--o{ medical_records : has
    doctors ||--o{ medical_records : writes
    patients ||--o{ billing : receives
    patients ||--o{ room_assignments : gets
    rooms ||--o{ room_assignments : hosts
```

`||--o{` means **one to many**. Example: one patient can have many bills.

`patients` and `doctors` are **many to many**: they connect through `appointments` and `medical_records`.

## 5. Rules to remember

**The database enforces these:**

- Department names and room numbers are unique.
- Phone numbers are unique inside each of `patients`, `doctors`, and `staff`.
- `blood_group`, if given, must be `A+`, `A-`, `B+`, `B-`, `O+`, `O-`, `AB+`, or `AB-`.
- A foreign key must point to a row that exists. You also cannot delete a row while other rows point to it.
- `patient_id` is **not** auto-incremented. You must provide it. The other IDs are auto-incremented.

So insert in this order: `departments`, `patients`, `rooms` first, then the tables that point to them.

**The database does not enforce these, so be careful:**

- `status` and `payment_status` accept any text. The sample data uses `Scheduled`, `Completed`, `Cancelled` and `Paid`, `Unpaid`, `Pending`.
- `rooms.is_available` does not update by itself when you add or end a room assignment.
- Nothing stops a room from holding more patients than its `capacity`.
- Nothing checks that `released_date` is after `assigned_date`.
- `released_date` is `NULL` when the patient is still in the room.

**Things in the sample data that may confuse you:**

- Some medical records name a different doctor than the matching appointment (patients 6 to 9).
- Some appointments are `Cancelled` or still `Scheduled`, but a medical record exists for that patient on or near that date.
- A medical record has no link to an appointment. You can only match them by patient and date.
- `Karim Youssef` is both a patient and a staff name. The tables do not link them. Use IDs, not names, to identify people.

## 6. Exercises

Run `USE demo;` first. Write each query yourself before opening the answer. The expected results are for fresh sample data.

### Level 1: one table

1. Show all patients with blood group `A+`.
2. Show the room numbers of available rooms.
3. How many bills are greater than 300?

<details>
<summary>Answers</summary>

```sql
-- 1. Amina Saleh, Tariq Mostafa
SELECT name FROM patients WHERE blood_group = 'A+';

-- 2. 102, 104, 105, 106, 107, 109, 110
SELECT room_number FROM rooms WHERE is_available = TRUE;

-- 3. 5
SELECT COUNT(*) FROM billing WHERE total_amount > 300;
```

</details>

### Level 2: grouping

4. What is the total amount for each payment status?
5. Which patients have more than one appointment?

<details>
<summary>Answers</summary>

```sql
-- 4. Paid 1980.50, Unpaid 995.75, Pending 460.00
SELECT payment_status, SUM(total_amount) AS total
FROM billing
GROUP BY payment_status;

-- 5. Amina Saleh (2)
SELECT p.name, COUNT(*) AS appointment_count
FROM patients p
JOIN appointments a ON a.patient_id = p.patient_id
GROUP BY p.patient_id, p.name
HAVING COUNT(*) > 1;
```

</details>

### Level 3: joins

6. Which patients are in a room now, and in which room?
7. Which departments have no staff?
8. Count the staff and doctors in **every** department.

<details>
<summary>Answers</summary>

```sql
-- 6. Amina Saleh 101, Nour Hany 103, Tariq Mostafa 108
SELECT p.name, r.room_number
FROM room_assignments ra
JOIN patients p ON p.patient_id = ra.patient_id
JOIN rooms r ON r.room_id = ra.room_id
WHERE ra.released_date IS NULL;

-- 7. Neurology, Gynecology
SELECT d.name
FROM departments d
LEFT JOIN staff s ON s.department_id = d.department_id
WHERE s.staff_id IS NULL;

-- 8. 10 rows. Cardiology: 2 staff, 1 doctor. Neurology: 0 staff, 1 doctor.
SELECT dp.name,
       COUNT(DISTINCT s.staff_id)  AS staff_count,
       COUNT(DISTINCT d.doctor_id) AS doctor_count
FROM departments dp
LEFT JOIN staff s   ON s.department_id = dp.department_id
LEFT JOIN doctors d ON d.department_id = dp.department_id
GROUP BY dp.department_id, dp.name;
```

</details>

## 7. Common mistakes

Some queries in `MySQL local.session.sql` show these mistakes. Most of that file is commented out. Copy one query at a time into your own file to run it.

| Mistake | Why it is wrong | Fix |
| ------- | --------------- | --- |
| `ON medical_records.patient_id = doctors.doctor_id` | It compares a patient ID with a doctor ID. It returns rows, but they are wrong | `ON medical_records.doctor_id = doctors.doctor_id` |
| `COUNT(s.staff_id)` after joining `staff` and `doctors` together | Each staff row repeats once for each doctor, so counts can be too high. The sample data has one doctor per department, which hides this for the staff count | Use `COUNT(DISTINCT ...)` |
| `JOIN` when you want all departments | A department with no match disappears | Use `LEFT JOIN` |
| `blood_group = "A+"` | Double quotes fail as text quotes when `ANSI_QUOTES` mode is on | Use single quotes: `'A+'` |
| `released_date = NULL` | This never matches | Use `IS NULL` |
| `UPDATE` or `DELETE` without `WHERE` | It changes every row | Run a `SELECT` with the same `WHERE` first |

The file also mentions a view (`Billing_Summary`) and a procedure (`GetPatientsByRoom`). `schema.sql` creates neither of them. The view's SQL is in the file, but the procedure's code is not.

## 8. Data recovery (advanced)

Skip this on your first day. You do not need it for normal work.

MySQL (InnoDB) can keep each table in its own `.ibd` file. The `demo/` folder holds the files of the original database. The scripts load them into a **separate** database, `demo_recover`:

1. `recover_1_prepare.sql` creates empty copies of the tables, then runs `DISCARD TABLESPACE` to remove their empty data files.
2. You copy the old `.ibd` files into the `demo_recover` data folder.
3. `recover_2_import.sql` runs `IMPORT TABLESPACE` so MySQL reads the old files.

Follow the exact steps in [README.md](README.md#recovering-data-from-the-ibd-files).

- Copy the files. Do not move them.
- `DISCARD TABLESPACE` deletes a table's data. Run it only on `demo_recover`.
- The recovered data can be different from `data.sql`.
- `Hospital.session.sql` queries `demo_recover`, so it works only after recovery.

## 9. How we work with Git

1. Start from the latest `main`:

   ```bash
   git switch main
   git pull
   git switch -c your-branch-name
   ```

2. Make your change and test it on your own database.
3. Check what you will commit with `git status` and `git diff --staged`.
4. Commit, push, and open a pull request.

Rules:

- **Never commit passwords.** Check `.vscode/settings.json` before you commit, because SQLTools can save connection details there.
- If you change `schema.sql`, update `data.sql`, `README.md`, and this guide too.
- Do not edit the files in `demo/`.
- Use made-up data only. Never add real patient information.

## 10. Check yourself

You know the project when you can:

- [ ] Set up the database from nothing
- [ ] Name the 9 tables and say how they connect
- [ ] Explain the difference between `appointments` and `medical_records`
- [ ] Say which rules the database does **not** enforce
- [ ] Solve exercises 1 to 8 without the answers
- [ ] Explain why the recovery uses a separate database
