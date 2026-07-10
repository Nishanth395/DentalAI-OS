from sqlalchemy import Column, String, Integer, Float, Boolean, ForeignKey, DateTime, Text
from sqlalchemy.orm import relationship
from database import Base
import datetime

class User(Base):
    __tablename__ = "users"
    id = Column(String, primary_key=True, index=True) # Matches Supabase auth UID
    email = Column(String, unique=True, index=True, nullable=False)
    role = Column(String, default="Patient") # Patient, Doctor, Receptionist, Admin
    name = Column(String, nullable=True)

class Doctor(Base):
    __tablename__ = "doctors"
    id = Column(String, primary_key=True, index=True) # Matches User ID
    name = Column(String, nullable=False)
    qualification = Column(String)
    experience = Column(String)
    specialization = Column(String)
    registration_number = Column(String)

    appointments = relationship("Appointment", back_populates="doctor")

class Patient(Base):
    __tablename__ = "patients"
    id = Column(String, primary_key=True, index=True) # Matches User ID or custom ID
    name = Column(String, nullable=False)
    age = Column(String)
    gender = Column(String)
    blood_group = Column(String)
    allergies = Column(Text) # JSON string array
    medical_history = Column(Text) # JSON string array
    insurance_provider = Column(String)
    insurance_policy = Column(String)
    insurance_expiry = Column(String)
    emergency_name = Column(String)
    emergency_relation = Column(String)
    emergency_phone = Column(String)

    appointments = relationship("Appointment", back_populates="patient")
    visits = relationship("Visit", back_populates="patient")

class Appointment(Base):
    __tablename__ = "appointments"
    id = Column(String, primary_key=True, index=True)
    patient_id = Column(String, ForeignKey("patients.id"))
    doctor_id = Column(String, ForeignKey("doctors.id"))
    date = Column(String, nullable=False) # YYYY-MM-DD
    time = Column(String, nullable=False) # e.g. 10:00 AM
    status = Column(String, default="requested") # requested, confirmed, checked-in, waiting, completed, cancelled, rescheduled
    reason = Column(String)
    notes = Column(Text)
    duration = Column(Integer, default=30)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

    patient = relationship("Patient", back_populates="appointments")
    doctor = relationship("Doctor", back_populates="appointments")
    consultation = relationship("Consultation", uselist=False, back_populates="appointment")

class Visit(Base):
    __tablename__ = "visits"
    id = Column(String, primary_key=True, index=True)
    patient_id = Column(String, ForeignKey("patients.id"))
    date = Column(String, nullable=False)
    doctor = Column(String, nullable=False)
    diagnosis = Column(String)
    soap_subjective = Column(Text)
    soap_objective = Column(Text)
    soap_assessment = Column(Text)
    soap_plan = Column(Text)
    invoice_amount = Column(Float, default=0.0)
    invoice_status = Column(String, default="pending") # paid, pending
    transcript = Column(Text)
    audio_url = Column(String)

    patient = relationship("Patient", back_populates="visits")

class Consultation(Base):
    __tablename__ = "consultations"
    id = Column(String, primary_key=True, index=True)
    appointment_id = Column(String, ForeignKey("appointments.id"), unique=True)
    transcript = Column(Text)
    soap_subjective = Column(Text)
    soap_objective = Column(Text)
    soap_assessment = Column(Text)
    soap_plan = Column(Text)
    diagnosis = Column(String)
    treatment_plan = Column(Text) # JSON string array of teeth treatments
    summary = Column(Text)

    appointment = relationship("Appointment", back_populates="consultation")
    prescriptions = relationship("Prescription", back_populates="consultation")

class Prescription(Base):
    __tablename__ = "prescriptions"
    id = Column(String, primary_key=True, index=True)
    consultation_id = Column(String, ForeignKey("consultations.id"))
    medicine = Column(String, nullable=False)
    dosage = Column(String)
    frequency = Column(String)
    duration = Column(String)
    instructions = Column(Text)

    consultation = relationship("Consultation", back_populates="prescriptions")

class EMRDocument(Base):
    __tablename__ = "emr_documents"
    id = Column(String, primary_key=True, index=True)
    patient_id = Column(String, ForeignKey("patients.id"))
    name = Column(String, nullable=False)
    type = Column(String, nullable=False) # x-ray, cbct, opg, photo, pdf, insurance, consent
    date = Column(String, nullable=False)
    size = Column(String)
    url = Column(String, nullable=False)

class Consent(Base):
    __tablename__ = "consents"
    id = Column(String, primary_key=True, index=True)
    patient_id = Column(String, ForeignKey("patients.id"))
    title = Column(String, nullable=False)
    description = Column(Text)
    signed = Column(Boolean, default=False)
    signed_date = Column(String)
    signature_text = Column(String)
