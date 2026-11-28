-- Sample (made-up) data for all 9 tables. Run once, after schema.sql.
-- Tables are filled in an order that satisfies the foreign keys.

USE demo;

INSERT INTO departments (department_id, name) VALUES
(101, 'Cardiology'),
(102, 'Neurology'),
(103, 'Orthopedics'),
(104, 'Pediatrics'),
(105, 'Dermatology'),
(106, 'Gynecology'),
(107, 'Urology'),
(108, 'Psychiatry'),
(109, 'ENT'),
(110, 'Ophthalmology');

INSERT INTO patients (patient_id, name, gender, phone, address, blood_group, dob, created_at) VALUES
(1,  'Amina Saleh',    'Female', '0100000001', '123 Main St, Cairo',         'A+',  '1990-03-12', '2025-04-01'),
(2,  'Hassan Ali',     'Male',   '0100000002', '456 Nile Ave, Alexandria',   'O-',  '1985-07-25', '2025-04-03'),
(3,  'Nour Hany',      'Female', '0100000003', '789 Tahrir Sq, Giza',        'B+',  '1998-11-02', '2025-04-05'),
(4,  'Karim Youssef',  'Male',   '0100000004', '22 Zamalek Rd, Cairo',       'AB+', '1979-01-18', '2025-04-08'),
(5,  'Laila Nabil',    'Female', '0100000005', '33 Garden City, Cairo',      'O+',  '2001-06-30', '2025-04-11'),
(6,  'Omar Fathy',     'Male',   '0100000006', '10 October St, Fayoum',      'A-',  '1993-09-14', '2025-04-13'),
(7,  'Salma Magdy',    'Female', '0100000007', '5 Maadi Blvd, Cairo',        'B-',  '1988-12-05', '2025-04-15'),
(8,  'Tariq Mostafa',  'Male',   '0100000008', '9 Port Said Rd, Ismailia',   'A+',  '1975-04-22', '2025-04-17'),
(9,  'Mona Adel',      'Female', '0100000009', '44 Suez Canal St, Suez',     'AB-', '1996-08-09', '2025-04-19'),
(10, 'Ibrahim Samir',  'Male',   '0100000010', '11 Luxor Temple Rd, Luxor',  'O-',  '2015-02-27', '2025-04-21');

INSERT INTO rooms (room_id, room_number, room_type, capacity, is_available) VALUES
(1,  101, 'Single', 1, FALSE),
(2,  102, 'Double', 2, TRUE),
(3,  103, 'ICU',    1, FALSE),
(4,  104, 'Single', 1, TRUE),
(5,  105, 'Double', 2, TRUE),
(6,  106, 'Ward',   6, TRUE),
(7,  107, 'Single', 1, TRUE),
(8,  108, 'Double', 2, FALSE),
(9,  109, 'ICU',    1, TRUE),
(10, 110, 'Ward',   8, TRUE);

INSERT INTO doctors (doctor_id, name, specialty, phone, email, department_id) VALUES
(1,  'Dr. Salma Najeeb',  'Cardiology',    '0110000001', 'salma@example.com',  101),
(2,  'Dr. Zain Karim',    'Neurology',     '0110000002', 'zain@example.com',   102),
(3,  'Dr. Ahmed Bilal',   'Orthopedics',   '0110000003', 'ahmed@example.com',  103),
(4,  'Dr. Layla Imran',   'Pediatrics',    '0110000004', 'layla@example.com',  104),
(5,  'Dr. Omar Latif',    'Dermatology',   '0110000005', 'omar@example.com',   105),
(6,  'Dr. Nadia Farooq',  'Gynecology',    '0110000006', 'nadia@example.com',  106),
(7,  'Dr. Yousuf Khan',   'Urology',       '0110000007', 'yousuf@example.com', 107),
(8,  'Dr. Huda Rahman',   'Psychiatry',    '0110000008', 'huda@example.com',   108),
(9,  'Dr. Bilal Qureshi', 'ENT',           '0110000009', 'bilal@example.com',  109),
(10, 'Dr. Sara Amin',     'Ophthalmology', '0110000010', 'sara@example.com',   110);

INSERT INTO staff (staff_id, name, role, phone, email, department_id) VALUES
(1,  'Mona Ahmed',     'Nurse',            '0120000001', 'mona@example.com',   101),
(2,  'Yasir Ibrahim',  'Lab Technician',   '0120000002', 'yasir@example.com',  101),
(3,  'Samiha Salah',   'Receptionist',     '0120000003', 'samiha@example.com', 103),
(4,  'Ali Hassan',     'Pharmacist',       '0120000004', 'ali@example.com',    104),
(5,  'Karim Youssef',  'Surgeon',          '0120000005', 'karim@example.com',  105),
(6,  'Sara Tarek',     'Accountant',       '0120000006', 'starek@example.com', 105),
(7,  'Tariq Ahmed',    'Security Guard',   '0120000007', 'tariq@example.com',  107),
(8,  'Layla Fathy',    'Admin Assistant',  '0120000008', 'lfathy@example.com', 108),
(9,  'Nabil Mustafa',  'Records Officer',  '0120000009', 'nabil@example.com',  109),
(10, 'Farida Saeed',   'Manager',          '0120000010', 'farida@example.com', 110);

INSERT INTO appointments (appointment_id, patient_id, doctor_id, appointment_date, reason, status) VALUES
(1,  1,  1,  '2025-04-02', 'Routine check-up', 'Completed'),
(2,  2,  2,  '2025-04-04', 'Follow-up',        'Completed'),
(3,  3,  3,  '2025-04-06', 'Consultation',     'Cancelled'),
(4,  4,  4,  '2025-04-09', 'Emergency',        'Completed'),
(5,  5,  5,  '2025-04-12', 'Routine check-up', 'Completed'),
(6,  6,  6,  '2025-04-14', 'Follow-up',        'Scheduled'),
(7,  7,  7,  '2025-04-16', 'Consultation',     'Cancelled'),
(8,  8,  8,  '2025-04-18', 'Emergency',        'Scheduled'),
(9,  9,  9,  '2025-04-20', 'Routine check-up', 'Completed'),
(10, 1,  1,  '2025-04-25', 'Follow-up',        'Scheduled');

INSERT INTO medical_records (record_id, patient_id, doctor_id, visit_date, diagnosis, treatment, prescription) VALUES
(1,  1,  1,  '2025-04-02', 'High blood pressure', 'Medication & lifestyle change', 'Atenolol 50mg'),
(2,  2,  2,  '2025-04-04', 'Migraine',            'Pain management',               'Ibuprofen 400mg'),
(3,  3,  3,  '2025-04-07', 'Fracture - right arm','Cast application',              'Calcium supplements'),
(4,  4,  4,  '2025-04-09', 'Flu',                 'Rest and fluids',               'Paracetamol 500mg'),
(5,  5,  5,  '2025-04-12', 'Skin rash',           'Topical ointment',              'Hydrocortisone cream'),
(6,  6,  7,  '2025-04-14', 'Urinary infection',   'Antibiotics',                   'Ciprofloxacin 500mg'),
(7,  7,  8,  '2025-04-16', 'Anxiety disorder',    'Therapy & medication',          'Sertraline 50mg'),
(8,  8,  9,  '2025-04-18', 'Ear infection',       'Antibiotic drops',              'Ofloxacin drops'),
(9,  9,  10, '2025-04-20', 'Blurry vision',       'Eye examination & drops',       'Lubricant eye drops'),
(10, 1,  1,  '2025-04-25', 'High blood pressure', 'Blood pressure review',         'Atenolol 50mg');

INSERT INTO billing (bill_id, patient_id, total_amount, bill_date, payment_status) VALUES
(1,  1,  250.00, '2025-04-02', 'Paid'),
(2,  2,  400.00, '2025-04-04', 'Unpaid'),
(3,  3,  850.50, '2025-04-07', 'Paid'),
(4,  4,  150.00, '2025-04-09', 'Pending'),
(5,  5,  200.00, '2025-04-12', 'Paid'),
(6,  6,  320.75, '2025-04-14', 'Unpaid'),
(7,  7,  500.00, '2025-04-16', 'Paid'),
(8,  8,  180.00, '2025-04-18', 'Paid'),
(9,  9,  275.00, '2025-04-20', 'Unpaid'),
(10, 1,  310.00, '2025-04-25', 'Pending');

INSERT INTO room_assignments (assignment_id, room_id, patient_id, assigned_date, released_date) VALUES
(1,  1,  1,  '2025-04-02', NULL),
(2,  2,  2,  '2025-04-04', '2025-04-08'),
(3,  3,  3,  '2025-04-07', NULL),
(4,  4,  4,  '2025-04-09', '2025-04-10'),
(5,  5,  5,  '2025-04-12', '2025-04-15'),
(6,  6,  6,  '2025-04-14', '2025-04-19'),
(7,  7,  7,  '2025-04-16', '2025-04-22'),
(8,  8,  8,  '2025-04-18', NULL),
(9,  9,  9,  '2025-04-20', '2025-04-23'),
(10, 2,  10, '2025-04-21', '2025-04-24');
