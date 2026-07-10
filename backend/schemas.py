from pydantic import BaseModel
from typing import List, Optional

class UserBase(BaseModel):
    id: str
    email: str
    role: str
    name: Optional[str] = None

    class Config:
        from_attributes = True

class UserCreate(UserBase):
    pass

class DoctorBase(BaseModel):
    id: str
    name: str
    qualification: Optional[str] = None
    experience: Optional[str] = None
    specialization: Optional[str] = None
    registration_number: Optional[str] = None

    class Config:
        from_attributes = True

class PatientBase(BaseModel):
    id: str
    name: str
    age: Optional[str] = None
    gender: Optional[str] = None
    blood_group: Optional[str] = None
    allergies: Optional[str] = "[]"
    medical_history: Optional[str] = "[]"
    insurance_provider: Optional[str] = None
    insurance_policy: Optional[str] = None
    insurance_expiry: Optional[str] = None
    emergency_name: Optional[str] = None
    emergency_relation: Optional[str] = None
    emergency_phone: Optional[str] = None

    class Config:
        from_attributes = True

class AppointmentCreate(BaseModel):
    id: str
    patient_id: str
    doctor_id: str
    date: str
    time: str
    status: Optional[str] = "requested"
    reason: Optional[str] = None
    notes: Optional[str] = None
    duration: Optional[int] = 30

class AppointmentStatusUpdate(BaseModel):
    status: str

class PrescriptionItem(BaseModel):
    medicine: str
    dose: str
    frequency: str
    duration: str
    instructions: Optional[str] = None

class ScribeSessionCreate(BaseModel):
    appointment_id: str
    transcript: str
    soap_subjective: str
    soap_objective: str
    soap_assessment: str
    soap_plan: str
    diagnosis: str
    treatment_plan: str # JSON array string of tooth treatments
    summary: str
    prescriptions: List[PrescriptionItem]

class ConsentSign(BaseModel):
    signature_text: str

class DocumentCreate(BaseModel):
    name: str
    type: str
    date: str
    size: str
    url: str
