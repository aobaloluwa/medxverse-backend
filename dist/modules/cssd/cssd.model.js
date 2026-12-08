import { Schema, model } from 'mongoose';
const CssdBatchSchema = new Schema({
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
}, { timestamps: true });
export const CssdBatch = model('CssdBatch', CssdBatchSchema);
