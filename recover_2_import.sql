-- Recovery step 3: run only after the .ibd copies are in the demo_recover data folder.
-- A warning about a missing .cfg file is expected.

USE demo_recover;

ALTER TABLE departments      IMPORT TABLESPACE;
ALTER TABLE patients         IMPORT TABLESPACE;
ALTER TABLE rooms            IMPORT TABLESPACE;
ALTER TABLE doctors          IMPORT TABLESPACE;
ALTER TABLE staff            IMPORT TABLESPACE;
ALTER TABLE appointments     IMPORT TABLESPACE;
ALTER TABLE medical_records  IMPORT TABLESPACE;
ALTER TABLE billing          IMPORT TABLESPACE;
ALTER TABLE room_assignments IMPORT TABLESPACE;
