import json
from database import SessionLocal, Base, engine
import models

# Create all schemas
Base.metadata.create_all(bind=engine)

def seed_database():
    db = SessionLocal()
    try:
        # Check if database is already seeded
        if db.query(models.User).first():
            print("Database already contains data. Seeding skipped.")
            return

        print("Seeding database...")

        # 1. Users list
        users = [
            models.User(id="pat-rv12", email="rohan@example.com", role="Patient", name="Rohan Varma"),
            models.User(id="pat-kr45", email="kavitha@example.com", role="Patient", name="Kavitha Reddy"),
            models.User(id="doc-ananya", email="ananya@example.com", role="Doctor", name="Dr. Ananya Sharma"),
            models.User(id="doc-suresh", email="suresh@example.com", role="Doctor", name="Dr. Suresh Kumar"),
            models.User(id="user-reception", email="reception@example.com", role="Receptionist", name="Main Receptionist"),
        ]
        for u in users:
            db.add(u)

        # 2. Doctors list
        doctors = [
            models.Doctor(id="doc-ananya", name="Dr. Ananya Sharma", qualification="BDS, MDS", experience="14 years", specialization="Orthodontist", registration_number="RGD-88290"),
            models.Doctor(id="doc-suresh", name="Dr. Suresh Kumar", qualification="BDS, DDS", experience="18 years", specialization="Implantologist", registration_number="RGD-11983"),
        ]
        for d in doctors:
            db.add(d)

        # 3. Patients list
        patients = [
            models.Patient(
                id="pat-rv12",
                name="Rohan Varma",
                age="32",
                gender="Male",
                blood_group="O Positive",
                allergies=json.dumps(["Penicillin", "Latex"]),
                medical_history=json.dumps(["Latex Sensitivity", "Penicillin Allergy"]),
                insurance_provider="Star Health Insurance",
                insurance_policy="SH-99210-A",
                insurance_expiry="12/2028",
                emergency_name="Anjali Varma",
                emergency_relation="Wife",
                emergency_phone="+91 98765 43210"
            ),
            models.Patient(
                id="pat-kr45",
                name="Kavitha Reddy",
                age="45",
                gender="Female",
                blood_group="B Positive",
                allergies=json.dumps(["Latex"]),
                medical_history=json.dumps(["Latex Allergy"]),
                insurance_provider="HDFC Ergo Health",
                insurance_policy="HE-11902-X",
                insurance_expiry="08/2027",
                emergency_name="Anand Reddy",
                emergency_relation="Husband",
                emergency_phone="+91 99887 76655"
            ),
        ]
        for p in patients:
            db.add(p)

        # 4. Appointments list
        appointments = [
            models.Appointment(id="appt-1", patient_id="pat-rv12", doctor_id="doc-ananya", date="2026-07-07", time="10:00 AM", status="confirmed", reason="Toothache checkup", notes="Severe pain lower molar", duration=30),
            models.Appointment(id="appt-2", patient_id="pat-kr45", doctor_id="doc-suresh", date="2026-07-07", time="11:30 AM", status="waiting", reason="Dental Implant consul", notes="Smile restoration consult", duration=60),
        ]
        for a in appointments:
            db.add(a)

        # 5. EMR documents list
        docs = [
            models.EMRDocument(id="doc-1", patient_id="pat-rv12", name="OPG Panoramic Full Jaw.png", type="opg", date="06/07/2026", size="4.2 MB", url="/scans/opg-pan.png"),
            models.EMRDocument(id="doc-2", patient_id="pat-rv12", name="Dental Insurance Card.pdf", type="insurance", date="15/05/2026", size="1.2 MB", url="/insurance/star-health.pdf"),
        ]
        for d in docs:
            db.add(d)

        # 6. Consents list
        consents = [
            models.Consent(id="con-1", patient_id="pat-rv12", title="Standard Endodontic Consent Form", description="I authorize Root Canal Treatment (RCT) on Tooth #36.", signed=True, signed_date="06/07/2026", signature_text="Rohan Varma"),
            models.Consent(id="con-2", patient_id="pat-rv12", title="Voice Recording & Scribe Authorization", description="I authorize recording of clinical consultations.", signed=False),
        ]
        for c in consents:
            db.add(c)

        db.commit()
        print("Database successfully seeded.")
    except Exception as e:
        db.rollback()
        print(f"Error seeding database: {e}")
    finally:
        db.close()

if __name__ == "__main__":
    seed_database()
