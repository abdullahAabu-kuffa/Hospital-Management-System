/*insert into demo.doctors (doctor_id, name, specialty, phone, email, department_id) values (11, 'Dr. Aisha Khalid', 'Cardiology', '0110000011', 'aisha.khalid@example.com', 105);
*/
-- DROP DATABASE demo_recover;

SELECT * FROM demo.patients;

SELECT COUNT(*) FROM demo.room_assignments;

select * from demo.doctors;

SELECT * FROM demo.patients;

select * from demo.staff;

select * from demo.departments;

select * from demo.appointments;

select * from demo.medical_records;

select * from demo.billing;

select * from demo.rooms;

SELECT * FROM demo.Billing_Summary;

SELECT * FROM demo.Billing_Summary WHERE payment_status = 'Pending';