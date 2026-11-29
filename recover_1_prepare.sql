-- Recovery step 1: create empty copies of the tables in a separate database.
-- Requires the tables in `demo` (created by schema.sql). `demo` is not changed.
-- Foreign keys are not copied by LIKE, which is fine for importing.
-- This fails on purpose if demo_recover already exists.

CREATE DATABASE demo_recover CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci;
USE demo_recover;

CREATE TABLE departments      LIKE demo.departments;
CREATE TABLE patients         LIKE demo.patients;
CREATE TABLE rooms            LIKE demo.rooms;
CREATE TABLE doctors          LIKE demo.doctors;
CREATE TABLE staff            LIKE demo.staff;
CREATE TABLE appointments     LIKE demo.appointments;
CREATE TABLE medical_records  LIKE demo.medical_records;
CREATE TABLE billing          LIKE demo.billing;
CREATE TABLE room_assignments LIKE demo.room_assignments;

-- Remove the new empty data files, so the old ones can take their place.
ALTER TABLE departments      DISCARD TABLESPACE;
ALTER TABLE patients         DISCARD TABLESPACE;
ALTER TABLE rooms            DISCARD TABLESPACE;
ALTER TABLE doctors          DISCARD TABLESPACE;
ALTER TABLE staff            DISCARD TABLESPACE;
ALTER TABLE appointments     DISCARD TABLESPACE;
ALTER TABLE medical_records  DISCARD TABLESPACE;
ALTER TABLE billing          DISCARD TABLESPACE;
ALTER TABLE room_assignments DISCARD TABLESPACE;

SELECT VERSION() AS version, @@datadir AS data_folder;
