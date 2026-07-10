from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
import models, schemas
from database import engine, get_db
from typing import List
import json

# Auto-create tables on database initialization
models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="DentalAI OS Clinic Backend", version="0.1.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"], # Next.js frontend port
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/api/health")
def health_check():
    return {"status": "healthy", "database": engine.name}

# ================================================
# Auth & User Routes
# ================================================
@app.post("/api/users", response_model=schemas.UserBase)
def create_user(user: schemas.UserCreate, db: Session = Depends(get_db)):
    db_user = db.query(models.User).filter(models.User.id == user.id).first()
    if db_user:
        return db_user
    new_user = models.User(id=user.id, email=user.email, role=user.role, name=user.name)
    db.add(new_user)
    
    # If the user is a Doctor or Patient, auto-create their profiles
    if user.role == "Doctor":
        doc = models.Doctor(id=user.id, name=user.name or "Dr. Assistant")
        db.add(doc)
    elif user.role == "Patient":
        pat = models.Patient(id=user.id, name=user.name or "Patient User")
        db.add(pat)

    db.commit()
    db.refresh(new_user)
    return new_user

@app.get("/api/users/{user_id}")
def get_user_role(user_id: str, db: Session = Depends(get_db)):
    user = db.query(models.User).filter(models.User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    return {"role": user.role, "email": user.email, "name": user.name}

# ================================================
# Appointments Routes
# ================================================
@app.get("/api/appointments")
def list_appointments(db: Session = Depends(get_db)):
    appts = db.query(models.Appointment).all()
    results = []
    for a in appts:
        results.append({
            "id": a.id,
            "patientId": a.patient_id,
            "patientName": a.patient.name if a.patient else "Unknown Patient",
            "doctorId": a.doctor_id,
            "doctorName": a.doctor.name if a.doctor else "Unknown Doctor",
            "service": a.reason,
            "date": a.date,
            "time": a.time,
            "status": a.status,
            "notes": a.notes,
            "duration": a.duration
        })
    return results

@app.post("/api/appointments")
def create_appointment(appt: schemas.AppointmentCreate, db: Session = Depends(get_db)):
    # Verify patient & doctor profiles exist
    patient = db.query(models.Patient).filter(models.Patient.id == appt.patient_id).first()
    if not patient:
        patient = models.Patient(id=appt.patient_id, name="Patient " + appt.patient_id)
        db.add(patient)
    
    doctor = db.query(models.Doctor).filter(models.Doctor.id == appt.doctor_id).first()
    if not doctor:
        doctor = models.Doctor(id=appt.doctor_id, name="Doctor " + appt.doctor_id)
        db.add(doctor)
        
    db_appt = models.Appointment(
        id=appt.id,
        patient_id=appt.patient_id,
        doctor_id=appt.doctor_id,
        date=appt.date,
        time=appt.time,
        status=appt.status,
        reason=appt.reason,
        notes=appt.notes,
        duration=appt.duration
    )
    db.add(db_appt)
    db.commit()
    return {"status": "created", "appointment_id": appt.id}

@app.put("/api/appointments/{appt_id}/status")
def update_appointment_status(appt_id: str, payload: schemas.AppointmentStatusUpdate, db: Session = Depends(get_db)):
    appt = db.query(models.Appointment).filter(models.Appointment.id == appt_id).first()
    if not appt:
        raise HTTPException(status_code=404, detail="Appointment not found")
    appt.status = payload.status
    db.commit()
    return {"status": "updated", "appointment_id": appt_id}

@app.put("/api/appointments/{appt_id}/reschedule")
def reschedule_appointment(appt_id: str, date: str, time: str, db: Session = Depends(get_db)):
    appt = db.query(models.Appointment).filter(models.Appointment.id == appt_id).first()
    if not appt:
        raise HTTPException(status_code=404, detail="Appointment not found")
    appt.date = date
    appt.time = time
    appt.status = "rescheduled"
    db.commit()
    return {"status": "rescheduled", "appointment_id": appt_id}

@app.delete("/api/appointments/{appt_id}")
def delete_appointment(appt_id: str, db: Session = Depends(get_db)):
    appt = db.query(models.Appointment).filter(models.Appointment.id == appt_id).first()
    if not appt:
        raise HTTPException(status_code=404, detail="Appointment not found")
    db.delete(appt)
    db.commit()
    return {"status": "deleted", "appointment_id": appt_id}

# ================================================
# Doctor AI Scribe & Consultation Routes
# ================================================
@app.post("/api/consultations")
def save_scribe_session(session_data: schemas.ScribeSessionCreate, db: Session = Depends(get_db)):
    appt = db.query(models.Appointment).filter(models.Appointment.id == session_data.appointment_id).first()
    if not appt:
        raise HTTPException(status_code=404, detail="Appointment reference not found")

    consultation_id = f"con-{session_data.appointment_id}"
    
    # Check if consultation already exists
    existing = db.query(models.Consultation).filter(models.Consultation.id == consultation_id).first()
    if existing:
        db.delete(existing)
        
    db_consultation = models.Consultation(
        id=consultation_id,
        appointment_id=session_data.appointment_id,
        transcript=session_data.transcript,
        soap_subjective=session_data.soap_subjective,
        soap_objective=session_data.soap_objective,
        soap_assessment=session_data.soap_assessment,
        soap_plan=session_data.soap_plan,
        diagnosis=session_data.diagnosis,
        treatment_plan=session_data.treatment_plan,
        summary=session_data.summary
    )
    db.add(db_consultation)
    db.flush()

    for item in session_data.prescriptions:
        db_p = models.Prescription(
            id=f"pr-{consultation_id}-{item.medicine}",
            consultation_id=consultation_id,
            medicine=item.medicine,
            dosage=item.dose,
            frequency=item.frequency,
            duration=item.duration,
            instructions=item.instructions
        )
        db.add(db_p)

    # Sync a new Visit object into the patient's EMR
    visit_id = f"vis-{session_data.appointment_id}"
    db_visit = models.Visit(
        id=visit_id,
        patient_id=appt.patient_id,
        date=appt.date,
        doctor=appt.doctor.name if appt.doctor else "Dr. Scribe Assistant",
        diagnosis=session_data.diagnosis,
        soap_subjective=session_data.soap_subjective,
        soap_objective=session_data.soap_objective,
        soap_assessment=session_data.soap_assessment,
        soap_plan=session_data.soap_plan,
        invoice_amount=5000.0,
        invoice_status="pending",
        transcript=session_data.transcript
    )
    db.add(db_visit)

    # Mark appointment status completed
    appt.status = "completed"
    
    db.commit()
    return {"status": "saved", "consultation_id": consultation_id}

# ================================================
# EMR Core Routes
# ================================================
@app.get("/api/emr/{patient_id}")
def get_patient_ehr(patient_id: str, db: Session = Depends(get_db)):
    pat = db.query(models.Patient).filter(models.Patient.id == patient_id).first()
    if not pat:
        raise HTTPException(status_code=404, detail="Patient profile not found")

    visits = db.query(models.Visit).filter(models.Visit.patient_id == patient_id).all()
    docs = db.query(models.EMRDocument).filter(models.EMRDocument.patient_id == patient_id).all()
    consents = db.query(models.Consent).filter(models.Consent.patient_id == patient_id).all()

    # Mapped lists formatting
    visits_list = []
    prescriptions_list = []
    
    for v in visits:
        visits_list.append({
            "id": v.id,
            "date": v.date,
            "doctor": v.doctor,
            "diagnosis": v.diagnosis,
            "soapNotes": {
                "subjective": v.soap_subjective,
                "objective": v.soap_objective,
                "assessment": v.soap_assessment,
                "plan": v.soap_plan
            },
            "prescriptions": [],
            "treatments": [],
            "attachments": [],
            "invoice": {"id": f"inv-{v.id}", "amount": v.invoice_amount, "status": v.invoice_status},
            "transcript": v.transcript
        })

    return {
        "demographics": {
            "id": pat.id,
            "name": pat.name,
            "age": pat.age,
            "gender": pat.gender,
            "bloodGroup": pat.blood_group,
            "alerts": json.loads(pat.medical_history or "[]"),
            "allergies": json.loads(pat.allergies or "[]"),
            "insurance": {"provider": pat.insurance_provider, "policyNumber": pat.insurance_policy, "expiry": pat.insurance_expiry},
            "emergencyContact": {"name": pat.emergency_name, "relation": pat.emergency_relation, "phone": pat.emergency_phone}
        },
        "visits": visits_list,
        "documents": [{"id": d.id, "name": d.name, "type": d.type, "date": d.date, "size": d.size, "url": d.url} for d in docs],
        "consents": [{"id": c.id, "title": c.title, "description": c.description, "signed": c.signed, "signedDate": c.signed_date, "signatureText": c.signature_text} for c in consents]
    }

@app.post("/api/emr/{patient_id}/documents")
def add_emr_document(patient_id: str, doc: schemas.DocumentCreate, db: Session = Depends(get_db)):
    doc_id = f"doc-{import_random_id()}"
    db_doc = models.EMRDocument(
        id=doc_id,
        patient_id=patient_id,
        name=doc.name,
        type=doc.type,
        date=doc.date,
        size=doc.size,
        url=doc.url
    )
    db.add(db_doc)
    db.commit()
    return {"status": "added", "document_id": doc_id}

@app.delete("/api/emr/documents/{doc_id}")
def delete_emr_document(doc_id: str, db: Session = Depends(get_db)):
    doc = db.query(models.EMRDocument).filter(models.EMRDocument.id == doc_id).first()
    if not doc:
        raise HTTPException(status_code=404, detail="Document not found")
    db.delete(doc)
    db.commit()
    return {"status": "deleted"}

@app.post("/api/emr/consent/{consent_id}/sign")
def sign_consent(consent_id: str, payload: schemas.ConsentSign, db: Session = Depends(get_db)):
    consent = db.query(models.Consent).filter(models.Consent.id == consent_id).first()
    if not consent:
        raise HTTPException(status_code=404, detail="Consent sheet not found")
    import datetime
    consent.signed = True
    consent.signature_text = payload.signature_text
    consent.signed_date = datetime.datetime.now().strftime("%d/%m/%Y")
    db.commit()
    return {"status": "signed"}

def import_random_id():
    import random
    return str(random.randint(100000, 999999))
