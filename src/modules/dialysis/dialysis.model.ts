import { Schema, model, Document } from 'mongoose';

export interface IDialysisSession extends Document {
  hospitalId: Schema.Types.ObjectId;
  patientId: Schema.Types.ObjectId;
  stationNumber: string;
  machineId: string;
  accessType: 'AV_FISTULA' | 'AV_GRAFT' | 'CVC_CATHETER' | 'PERITONEAL';
  preDialysisWeightKg: number;
  postDialysisWeightKg?: number;
  targetUltrafiltrationMl: number;
  dialysateTemperatureC: number;
  bloodFlowRateMlMin: number;
  status: 'SCHEDULED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';
  startTime?: Date;
  endTime?: Date;
  complications?: string[];
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

const DialysisSessionSchema = new Schema<IDialysisSession>(
  {
    hospitalId: { type: Schema.Types.ObjectId, ref: 'Hospital', required: true, index: true },
    patientId: { type: Schema.Types.ObjectId, ref: 'Patient', required: true, index: true },
    stationNumber: { type: String, required: true },
    machineId: { type: String, required: true },
    accessType: { type: String, enum: ['AV_FISTULA', 'AV_GRAFT', 'CVC_CATHETER', 'PERITONEAL'], default: 'AV_FISTULA' },
    preDialysisWeightKg: { type: Number, required: true },
    postDialysisWeightKg: { type: Number },
    targetUltrafiltrationMl: { type: Number, required: true },
    dialysateTemperatureC: { type: Number, default: 36.5 },
    bloodFlowRateMlMin: { type: Number, default: 300 },
    status: { type: String, enum: ['SCHEDULED', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED'], default: 'SCHEDULED' },
    startTime: { type: Date },
    endTime: { type: Date },
    complications: [{ type: String }],
    notes: { type: String },
  },
  { timestamps: true }
);

export const DialysisSession = model<IDialysisSession>('DialysisSession', DialysisSessionSchema);
