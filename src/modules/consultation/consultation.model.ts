import mongoose, { Schema, model } from 'mongoose';
import {
  IConsultationDocument,
  EncounterType,
  ConsultationStatus,
  DiagnosisType,
} from './consultation.types.js';

const DiagnosisSchema = new Schema(
  {
    code: { type: String, trim: true },
    description: { type: String, required: true, trim: true },
    type: {
      type: String,
      enum: Object.values(DiagnosisType),
      default: DiagnosisType.PROVISIONAL,
    },
    certainty: { type: String, trim: true },
    justification: { type: String, trim: true },
    supportingFindings: { type: String, trim: true },
    againstFindings: { type: String, trim: true },
  },
  { _id: false }
);

const PrescriptionItemSchema = new Schema(
  {
    medicationName: { type: String, required: true, trim: true },
    genericName: { type: String, trim: true },
    strength: { type: String, trim: true },
    dosage: { type: String, required: true, trim: true },
    route: { type: String, trim: true },
    frequency: { type: String, required: true, trim: true },
    duration: { type: String, required: true, trim: true },
    quantity: { type: Number },
    instructions: { type: String, trim: true },
    status: { type: String, default: 'PENDING' },
  },
  { _id: false }
);

const InvestigationItemSchema = new Schema(
  {
    category: { type: String, enum: ['LAB', 'RADIOLOGY', 'ECG', 'SPECIALIZED'], default: 'LAB' },
    testName: { type: String, required: true, trim: true },
    clinicalIndication: { type: String, trim: true },
    priority: { type: String, enum: ['ROUTINE', 'URGENT', 'STAT'], default: 'ROUTINE' },
    status: { type: String, enum: ['ORDERED', 'IN_PROGRESS', 'COMPLETED'], default: 'ORDERED' },
    result: { type: String, trim: true },
    interpretation: { type: String, trim: true },
  },
  { _id: false }
);

const TriageAssessmentSchema = new Schema(
  {
    bpSystolic: { type: Number },
    bpDiastolic: { type: Number },
    pulseRate: { type: Number },
    respiratoryRate: { type: Number },
    temperature: { type: Number },
    oxygenSaturation: { type: Number },
    weightKg: { type: Number },
    heightCm: { type: Number },
    bmi: { type: Number },
    bloodGlucose: { type: String, trim: true },
    painScore: { type: Number, min: 0, max: 10 },
    consciousnessLevel: { type: String, trim: true },
    allergies: { type: [String], default: [] },
    medicalConditions: { type: [String], default: [] },
    currentMedications: { type: [String], default: [] },
    triageCategory: { type: String, trim: true },
    fallRisk: { type: Boolean, default: false },
  },
  { _id: false }
);

const SocratesHPCSchema = new Schema(
  {
    onset: { type: String, trim: true },
    duration: { type: String, trim: true },
    progression: { type: String, trim: true },
    location: { type: String, trim: true },
    character: { type: String, trim: true },
    radiation: { type: String, trim: true },
    severity: { type: String, trim: true },
    timing: { type: String, trim: true },
    aggravatingFactors: { type: String, trim: true },
    relievingFactors: { type: String, trim: true },
    associatedSymptoms: { type: String, trim: true },
    previousTreatment: { type: String, trim: true },
  },
  { _id: false }
);

const PhysicalExaminationSchema = new Schema(
  {
    generalAppearance: { type: String, trim: true },
    consciousness: { type: String, trim: true },
    orientation: { type: String, trim: true },
    pallor: { type: Boolean, default: false },
    jaundice: { type: Boolean, default: false },
    cyanosis: { type: Boolean, default: false },
    clubbing: { type: Boolean, default: false },
    oedema: { type: Boolean, default: false },
    lymphadenopathy: { type: Boolean, default: false },
    cvs: { type: String, trim: true },
    rs: { type: String, trim: true },
    git: { type: String, trim: true },
    cns: { type: String, trim: true },
    musculoskeletal: { type: String, trim: true },
    genitourinary: { type: String, trim: true },
  },
  { _id: false }
);

const PatientHistorySchema = new Schema(
  {
    pastMedical: { type: [String], default: [] },
    pastSurgical: { type: [String], default: [] },
    drugHistory: { type: [String], default: [] },
    allergies: { type: [String], default: [] },
    familyHistory: { type: [String], default: [] },
    socialHistory: { type: [String], default: [] },
  },
  { _id: false }
);

const ConsultationSchema = new Schema<IConsultationDocument>(
  {
    hospitalId: { type: Schema.Types.ObjectId, ref: 'Account', required: true, index: true },
    patientId: { type: Schema.Types.ObjectId, ref: 'Patient', required: true, index: true },
    doctorId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    appointmentId: { type: Schema.Types.ObjectId, ref: 'Appointment', index: true },
    encounterType: {
      type: String,
      enum: Object.values(EncounterType),
      default: EncounterType.CLINIC_VISIT,
    },
    status: {
      type: String,
      enum: Object.values(ConsultationStatus),
      default: ConsultationStatus.IN_PROGRESS,
      index: true,
    },

    visitType: { type: String, default: 'New' },
    encounterNumber: { type: String, trim: true },
    paymentStatus: { type: String, default: 'Paid / Active' },
    consultingDoctor: { type: String, trim: true },
    referringDoctor: { type: String, trim: true },

    triage: { type: TriageAssessmentSchema, default: () => ({}) },
    chiefComplaint: { type: String, required: true, trim: true },
    hpc: { type: SocratesHPCSchema, default: () => ({}) },
    historyOfPresentIllness: { type: String, trim: true },
    medicalHistory: { type: PatientHistorySchema, default: () => ({}) },
    physicalExamination: { type: PhysicalExaminationSchema, default: () => ({}) },

    provisionalDiagnoses: { type: [DiagnosisSchema], default: [] },
    differentialDiagnoses: { type: [DiagnosisSchema], default: [] },
    investigations: { type: [InvestigationItemSchema], default: [] },
    finalDiagnosis: { type: DiagnosisSchema },

    treatmentPlan: { type: String, trim: true },
    prescriptions: { type: [PrescriptionItemSchema], default: [] },
    nonPharmacological: { type: String, trim: true },
    proceduresAndInterventions: { type: String, trim: true },
    referrals: { type: String, trim: true },

    counsellingNotes: { type: String, trim: true },
    followUpDate: { type: Date },
    followUpDepartment: { type: String, trim: true },
    clinicalDisposition: { type: String, default: 'Discharged home' },

    doctorName: { type: String, trim: true },
    doctorDesignation: { type: String, trim: true },
    doctorRegistrationNumber: { type: String, trim: true },
    digitalSignature: { type: String, trim: true },

    completedAt: { type: Date },
  },
  { timestamps: true }
);

export const ConsultationModel = mongoose.models.Consultation || model<IConsultationDocument>('Consultation', ConsultationSchema);
