import { Schema, model, Document } from 'mongoose';

export interface IAlert extends Document {
  hospitalId: Schema.Types.ObjectId;
  module: string;
  severity: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
  patientId?: Schema.Types.ObjectId;
  message: string;
  ownerId?: Schema.Types.ObjectId;
  ownerName?: string;
  status: 'OPEN' | 'ACKNOWLEDGED' | 'RESOLVED';
  ackAt?: Date;
  resolvedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const AlertSchema = new Schema<IAlert>(
  {
    hospitalId: { type: Schema.Types.ObjectId, ref: 'Hospital', required: true, index: true },
    module: { type: String, required: true },
    severity: { type: String, enum: ['CRITICAL', 'HIGH', 'MEDIUM', 'LOW'], default: 'HIGH' },
    patientId: { type: Schema.Types.ObjectId, ref: 'Patient' },
    message: { type: String, required: true },
    ownerId: { type: Schema.Types.ObjectId, ref: 'Staff' },
    ownerName: { type: String, default: 'Unassigned' },
    status: { type: String, enum: ['OPEN', 'ACKNOWLEDGED', 'RESOLVED'], default: 'OPEN' },
    ackAt: { type: Date },
    resolvedAt: { type: Date },
  },
  { timestamps: true }
);

export const Alert = model<IAlert>('Alert', AlertSchema);

export interface ICensusSnapshot extends Document {
  hospitalId: Schema.Types.ObjectId;
  date: string; // YYYY-MM-DD
  wardId?: Schema.Types.ObjectId;
  admissions: number;
  discharges: number;
  transfers: number;
  deaths: number;
  births: number;
  occupancyPct: number;
  createdAt: Date;
}

const CensusSnapshotSchema = new Schema<ICensusSnapshot>(
  {
    hospitalId: { type: Schema.Types.ObjectId, ref: 'Hospital', required: true, index: true },
    date: { type: String, required: true },
    wardId: { type: Schema.Types.ObjectId, ref: 'Ward' },
    admissions: { type: Number, default: 0 },
    discharges: { type: Number, default: 0 },
    transfers: { type: Number, default: 0 },
    deaths: { type: Number, default: 0 },
    births: { type: Number, default: 0 },
    occupancyPct: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const CensusSnapshot = model<ICensusSnapshot>('CensusSnapshot', CensusSnapshotSchema);
