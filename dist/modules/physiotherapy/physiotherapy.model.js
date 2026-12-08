import { Schema, model } from 'mongoose';
const PhysioSessionSchema = new Schema({
    hospitalId: { type: Schema.Types.ObjectId, ref: 'Hospital', required: true, index: true },
    patientId: { type: Schema.Types.ObjectId, ref: 'Patient', required: true, index: true },
    therapistId: { type: Schema.Types.ObjectId, ref: 'Staff' },
    category: {
        type: String,
        enum: ['MUSCULOSKELETON', 'NEUROLOGICAL', 'PEDIATRIC', 'SPORTS_REHAB', 'POST_SURGERY'],
        default: 'MUSCULOSKELETON',
    },
    treatmentPlan: { type: String, required: true },
    painScalePre: { type: Number, min: 0, max: 10, required: true },
    painScalePost: { type: Number, min: 0, max: 10 },
    status: { type: String, enum: ['SCHEDULED', 'COMPLETED', 'CANCELLED'], default: 'SCHEDULED' },
    notes: { type: String },
}, { timestamps: true });
export const PhysioSession = model('PhysioSession', PhysioSessionSchema);
