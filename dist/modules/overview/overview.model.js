import { Schema, model } from 'mongoose';
const AlertSchema = new Schema({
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
}, { timestamps: true });
export const Alert = model('Alert', AlertSchema);
const CensusSnapshotSchema = new Schema({
    hospitalId: { type: Schema.Types.ObjectId, ref: 'Hospital', required: true, index: true },
    date: { type: String, required: true },
    wardId: { type: Schema.Types.ObjectId, ref: 'Ward' },
    admissions: { type: Number, default: 0 },
    discharges: { type: Number, default: 0 },
    transfers: { type: Number, default: 0 },
    deaths: { type: Number, default: 0 },
    births: { type: Number, default: 0 },
    occupancyPct: { type: Number, default: 0 },
}, { timestamps: true });
export const CensusSnapshot = model('CensusSnapshot', CensusSnapshotSchema);
