import { Schema, model, Document } from 'mongoose';

export interface ICssdBatch extends Document {
  hospitalId: Schema.Types.ObjectId;
  batchNumber: string;
  sterilizerId: string;
  sterilizationType: 'AUTOCLAVE' | 'ETHYLENE_OXIDE' | 'PLASMA_GAS' | 'DRY_HEAT';
  temperatureC: number;
  cycleDurationMin: number;
  status: 'QUEUED' | 'IN_PROCESS' | 'STERILIZED' | 'RELEASED' | 'FAILED';
  biologicalIndicatorPassed: boolean;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

const CssdBatchSchema = new Schema<ICssdBatch>(
  {
    hospitalId: { type: Schema.Types.ObjectId, ref: 'Hospital', required: true, index: true },
    batchNumber: { type: String, required: true },
    sterilizerId: { type: String, required: true },
    sterilizationType: {
      type: String,
      enum: ['AUTOCLAVE', 'ETHYLENE_OXIDE', 'PLASMA_GAS', 'DRY_HEAT'],
      default: 'AUTOCLAVE',
    },
    temperatureC: { type: Number, required: true },
    cycleDurationMin: { type: Number, required: true },
    status: {
      type: String,
      enum: ['QUEUED', 'IN_PROCESS', 'STERILIZED', 'RELEASED', 'FAILED'],
      default: 'QUEUED',
    },
    biologicalIndicatorPassed: { type: Boolean, default: true },
    notes: { type: String },
  },
  { timestamps: true }
);

export const CssdBatch = model<ICssdBatch>('CssdBatch', CssdBatchSchema);
