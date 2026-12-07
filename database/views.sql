-- Views for the demo database. Run after schema.sql. Safe to run again.
USE demo;

-- Each bill with the patient's name.
CREATE OR REPLACE VIEW Billing_Summary AS
SELECT p.name AS patient_name,
       b.total_amount,
       b.bill_date,
       b.payment_status
FROM patients p
JOIN billing b ON p.patient_id = b.patient_id;
