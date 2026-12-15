import mongoose, { Schema } from 'mongoose';
const departmentSchema = new Schema({
    hospitalId: { type: Schema.Types.ObjectId, required: true, index: true },
    name: { type: String, required: true, trim: true },
    code: { type: String, trim: true },
    description: { type: String, trim: true },
    isActive: { type: Boolean, default: true },
}, { timestamps: true });
departmentSchema.index({ hospitalId: 1, name: 1 }, { unique: true });
export const DepartmentModel = mongoose.models.Department || mongoose.model('Department', departmentSchema);
