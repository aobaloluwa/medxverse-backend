import { Document, Types } from 'mongoose';

export enum EncounterType {
  CLINIC_VISIT = 'CLINIC_VISIT',
  EMERGENCY = 'EMERGENCY',
  WARD_ROUND = 'WARD_ROUND',
  TELEHEALTH = 'TELEHEALTH',
  FOLLOW_UP = 'FOLLOW_UP',
}

export enum ConsultationStatus {
  DRAFT = 'DRAFT',
  IN_PROGRESS = 'IN_PROGRESS',
  COMPLETED = 'COMPLETED',
  AMENDED = 'AMENDED',
  CANCELLED = 'CANCELLED',
}

export enum DiagnosisType {
  PROVISIONAL = 'PROVISIONAL',
  PRIMARY = 'PRIMARY',
  SECONDARY = 'SECONDARY',
  DIFFERENTIAL = 'DIFFERENTIAL',
}

export interface IDiagnosis {
  code?: string; // ICD-10
  description: string;
  type: DiagnosisType;
  certainty?: string;
  justification?: string;
  supportingFindings?: string;
  againstFindings?: string;
}

export interface IPrescriptionItem {
  medicationName: string;
  genericName?: string;
  strength?: string;
  dosage: string;
  route?: string;
  frequency: string;
  duration: string;
  quantity?: number;
  instructions?: string;
  status?: string;
}

export interface IInvestigationItem {
  category: 'LAB' | 'RADIOLOGY' | 'ECG' | 'SPECIALIZED';
  testName: string;
  clinicalIndication?: string;
  priority: 'ROUTINE' | 'URGENT' | 'STAT';
  status: 'ORDERED' | 'IN_PROGRESS' | 'COMPLETED';
  result?: string;
  interpretation?: string;
}

export interface ITriageAssessment {
  bpSystolic?: number;
  bpDiastolic?: number;
  pulseRate?: number;
  respiratoryRate?: number;
  temperature?: number;
  oxygenSaturation?: number;
  weightKg?: number;
  heightCm?: number;
  bmi?: number;
  bloodGlucose?: string;
  painScore?: number;
  consciousnessLevel?: string;
  allergies?: string[];
  medicalConditions?: string[];
  currentMedications?: string[];
  triageCategory?: string;
  fallRisk?: boolean;
}

export interface ISocratesHPC {
  onset?: string;
  duration?: string;
  progression?: string;
  location?: string;
  character?: string;
  radiation?: string;
  severity?: string;
  timing?: string;
  aggravatingFactors?: string;
  relievingFactors?: string;
  associatedSymptoms?: string;
  previousTreatment?: string;
}

export interface IPhysicalExamination {
  generalAppearance?: string;
  consciousness?: string;
  orientation?: string;
  pallor?: boolean;
  jaundice?: boolean;
  cyanosis?: boolean;
  clubbing?: boolean;
  oedema?: boolean;
  lymphadenopathy?: boolean;
  cvs?: string;
  rs?: string;
  git?: string;
  cns?: string;
  musculoskeletal?: string;
  genitourinary?: string;
}

export interface IPatientHistory {
  pastMedical?: string[];
  pastSurgical?: string[];
  drugHistory?: string[];
  allergies?: string[];
  familyHistory?: string[];
  socialHistory?: string[];
}

export interface IConsultation {
  hospitalId: Types.ObjectId;
  patientId: Types.ObjectId;
  doctorId: Types.ObjectId;
  appointmentId?: Types.ObjectId;
  encounterType: EncounterType;
  status: ConsultationStatus;

  visitType?: string;
  encounterNumber?: string;
  paymentStatus?: string;
  consultingDoctor?: string;
  referringDoctor?: string;

  triage?: ITriageAssessment;
  chiefComplaint: string;
  hpc?: ISocratesHPC;
  historyOfPresentIllness?: string;
  medicalHistory?: IPatientHistory;
  physicalExamination?: IPhysicalExamination;

  provisionalDiagnoses: IDiagnosis[];
  differentialDiagnoses: IDiagnosis[];
  investigations: IInvestigationItem[];
  finalDiagnosis?: IDiagnosis;

  treatmentPlan?: string;
  prescriptions: IPrescriptionItem[];
  nonPharmacological?: string;
  proceduresAndInterventions?: string;
  referrals?: string;

  counsellingNotes?: string;
  followUpDate?: Date;
  followUpDepartment?: string;
  clinicalDisposition?: string;

  doctorName?: string;
  doctorDesignation?: string;
  doctorRegistrationNumber?: string;
  digitalSignature?: string;

  completedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface IConsultationDocument extends IConsultation, Document {
  _id: Types.ObjectId;
}

export interface CreateConsultationDTO extends Omit<Partial<IConsultation>, 'patientId'> {
  patientId: string;
  chiefComplaint: string;
}

export interface UpdateConsultationDTO extends Partial<IConsultation> {}

export interface GetConsultationsQueryDTO {
  patientId?: string;
  doctorId?: string;
  status?: ConsultationStatus;
  encounterType?: EncounterType;
  page?: string;
  limit?: string;
}
