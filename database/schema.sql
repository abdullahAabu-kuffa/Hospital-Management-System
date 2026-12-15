-- Hospital Management System: table structure only (no data).
-- Rebuilt from the definitions stored in demo/*.ibd (created with MySQL 8.0.41).
-- Views and stored procedures are not included.

CREATE DATABASE IF NOT EXISTS demo
  CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci;
USE demo;

-- Tables are listed so that each one comes after the tables it links to.

CREATE TABLE departments (
  department_id INT NOT NULL AUTO_INCREMENT,
  name          VARCHAR(30) NOT NULL,
  PRIMARY KEY (department_id),
  UNIQUE KEY un_department_name (name)
) ENGINE=InnoDB ROW_FORMAT=DYNAMIC DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

CREATE TABLE patients (
  patient_id  INT NOT NULL AUTO_INCREMENT,
  name        VARCHAR(30),
  gender      VARCHAR(30),
  phone       VARCHAR(15),
  address     VARCHAR(50),
  blood_group VARCHAR(20),
  dob         DATE,
  created_at  DATE,
  PRIMARY KEY (patient_id),
  UNIQUE KEY un_phone (phone),
  CONSTRAINT ch_blood CHECK (blood_group IN ('A+','A-','B+','B-','O+','O-','AB+','AB-'))
) ENGINE=InnoDB ROW_FORMAT=DYNAMIC DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

CREATE TABLE rooms (
  room_id      INT NOT NULL AUTO_INCREMENT,
  room_number  INT,
  room_type    VARCHAR(20) NOT NULL,
  capacity     INT NOT NULL,
  is_available TINYINT(1) NOT NULL DEFAULT 1,
  PRIMARY KEY (room_id),
  UNIQUE KEY un_room_number (room_number)
) ENGINE=InnoDB ROW_FORMAT=DYNAMIC DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

CREATE TABLE doctors (
  doctor_id     INT NOT NULL AUTO_INCREMENT,
  name          VARCHAR(30) NOT NULL,
  specialty     VARCHAR(30) NOT NULL,
  phone         VARCHAR(15) NOT NULL,
  email         VARCHAR(30) NOT NULL,
  department_id INT NOT NULL,
  PRIMARY KEY (doctor_id),
  UNIQUE KEY un_doctor_phone (phone),
  KEY fk_department_id (department_id),
  CONSTRAINT fk_department_id FOREIGN KEY (department_id) REFERENCES departments (department_id)
) ENGINE=InnoDB ROW_FORMAT=DYNAMIC DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

CREATE TABLE staff (
  staff_id      INT NOT NULL AUTO_INCREMENT,
  name          VARCHAR(30) NOT NULL,
  role          VARCHAR(30) NOT NULL,
  phone         VARCHAR(15) NOT NULL,
  email         VARCHAR(30) NOT NULL,
  department_id INT NOT NULL,
  PRIMARY KEY (staff_id),
  UNIQUE KEY un_staff_phone (phone),
  KEY fk_Staff_department_id (department_id),
  CONSTRAINT fk_Staff_department_id FOREIGN KEY (department_id) REFERENCES departments (department_id)
) ENGINE=InnoDB ROW_FORMAT=DYNAMIC DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

CREATE TABLE appointments (
  appointment_id   INT NOT NULL AUTO_INCREMENT,
  patient_id       INT NOT NULL,
  doctor_id        INT NOT NULL,
  appointment_date DATE NOT NULL,
  reason           VARCHAR(100),
  status           VARCHAR(50),
  PRIMARY KEY (appointment_id),
  KEY fk_patient_id (patient_id),
  KEY fk_doctor_id (doctor_id),
  CONSTRAINT fk_patient_id FOREIGN KEY (patient_id) REFERENCES patients (patient_id),
  CONSTRAINT fk_doctor_id FOREIGN KEY (doctor_id) REFERENCES doctors (doctor_id)
) ENGINE=InnoDB ROW_FORMAT=DYNAMIC DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

CREATE TABLE medical_records (
  record_id    INT NOT NULL AUTO_INCREMENT,
  patient_id   INT NOT NULL,
  doctor_id    INT NOT NULL,
  visit_date   DATE NOT NULL,
  diagnosis    VARCHAR(255),
  treatment    VARCHAR(255),
  prescription VARCHAR(255),
  PRIMARY KEY (record_id),
  KEY fk_medical_patient_id (patient_id),
  KEY fk_medical_doctor_id (doctor_id),
  CONSTRAINT fk_medical_patient_id FOREIGN KEY (patient_id) REFERENCES patients (patient_id),
  CONSTRAINT fk_medical_doctor_id FOREIGN KEY (doctor_id) REFERENCES doctors (doctor_id)
) ENGINE=InnoDB ROW_FORMAT=DYNAMIC DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

CREATE TABLE billing (
  bill_id        INT NOT NULL AUTO_INCREMENT,
  patient_id     INT NOT NULL,
  total_amount   DECIMAL(10,2) NOT NULL,
  bill_date      DATE NOT NULL,
  payment_status VARCHAR(20) NOT NULL,
  PRIMARY KEY (bill_id),
  KEY fk_billing_patient_id (patient_id),
  CONSTRAINT fk_billing_patient_id FOREIGN KEY (patient_id) REFERENCES patients (patient_id)
) ENGINE=InnoDB ROW_FORMAT=DYNAMIC DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

CREATE TABLE room_assignments (
  assignment_id INT NOT NULL AUTO_INCREMENT,
  room_id       INT NOT NULL,
  patient_id    INT NOT NULL,
  assigned_date DATE,
  released_date DATE,
  PRIMARY KEY (assignment_id),
  KEY fk_room_id (room_id),
  KEY fk_Room_Assignments_patient_id (patient_id),
  CONSTRAINT fk_room_id FOREIGN KEY (room_id) REFERENCES rooms (room_id),
  CONSTRAINT fk_Room_Assignments_patient_id FOREIGN KEY (patient_id) REFERENCES patients (patient_id)
) ENGINE=InnoDB ROW_FORMAT=DYNAMIC DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
