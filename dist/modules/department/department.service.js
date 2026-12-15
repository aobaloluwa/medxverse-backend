import { Types } from 'mongoose';
import { DepartmentModel } from './department.model.js';
const DEFAULT_DEPARTMENTS = [
    { name: 'Outpatient', code: 'OPD', description: 'General outpatient consultations and triage' },
    { name: 'Emergency', code: 'ER', description: 'Emergency and trauma care unit' },
    { name: 'Neurosurgery', code: 'NSUR', description: 'Nervous system and brain surgery' },
    { name: 'Cardiology', code: 'CARD', description: 'Heart and cardiovascular care' },
    { name: 'Pediatrics', code: 'PED', description: 'Medical care of infants, children, and adolescents' },
    { name: 'General Medicine', code: 'GEN', description: 'General internal medicine' },
    { name: 'Surgery', code: 'SURG', description: 'General surgical procedures and theater' },
    { name: 'Orthopedics', code: 'ORTH', description: 'Musculoskeletal system care' },
    { name: 'Radiology', code: 'RAD', description: 'Medical imaging and diagnostics' },
    { name: 'Laboratory', code: 'LAB', description: 'Pathology and medical lab testing' },
    { name: 'Pharmacy', code: 'PHARM', description: 'Medication dispensing and pharmacy' },
    { name: 'ICU', code: 'ICU', description: 'Intensive Care Unit' },
    { name: 'Obstetrics & Gynecology', code: 'OBGYN', description: 'Maternal health and gynecology' },
    { name: 'Dental', code: 'DENT', description: 'Dental and oral health' },
    { name: 'Ophthalmology', code: 'OPH', description: 'Eye care and vision' },
    { name: 'Physiotherapy', code: 'PHYS', description: 'Physical therapy and rehabilitation' },
];
export class DepartmentService {
    static async list(hospitalId) {
        const hid = new Types.ObjectId(hospitalId);
        let departments = await DepartmentModel.find({ hospitalId: hid }).sort({ name: 1 });
        if (departments.length === 0) {
            const seedDocs = DEFAULT_DEPARTMENTS.map(d => ({
                hospitalId: hid,
                ...d,
                isActive: true,
            }));
            try {
                await DepartmentModel.insertMany(seedDocs, { ordered: false });
            }
            catch (err) {
                // Ignore duplicate key errors if seeded concurrently
            }
            departments = await DepartmentModel.find({ hospitalId: hid }).sort({ name: 1 });
        }
        return departments;
    }
    static async create(hospitalId, data) {
        const hid = new Types.ObjectId(hospitalId);
        const existing = await DepartmentModel.findOne({ hospitalId: hid, name: { $regex: `^${data.name.trim()}$`, $options: 'i' } });
        if (existing) {
            throw new Error(`Department "${data.name}" already exists for this hospital.`);
        }
        return DepartmentModel.create({
            hospitalId: hid,
            name: data.name.trim(),
            code: data.code?.trim(),
            description: data.description?.trim(),
            isActive: true,
        });
    }
    static async update(hospitalId, id, data) {
        const hid = new Types.ObjectId(hospitalId);
        const deptId = new Types.ObjectId(id);
        const dept = await DepartmentModel.findOne({ _id: deptId, hospitalId: hid });
        if (!dept) {
            throw new Error('Department not found.');
        }
        if (data.name) {
            dept.name = data.name.trim();
        }
        if (data.code !== undefined) {
            dept.code = data.code?.trim();
        }
        if (data.description !== undefined) {
            dept.description = data.description?.trim();
        }
        if (data.isActive !== undefined) {
            dept.isActive = data.isActive;
        }
        await dept.save();
        return dept;
    }
    static async remove(hospitalId, id) {
        const hid = new Types.ObjectId(hospitalId);
        const deptId = new Types.ObjectId(id);
        const result = await DepartmentModel.deleteOne({ _id: deptId, hospitalId: hid });
        if (result.deletedCount === 0) {
            throw new Error('Department not found.');
        }
        return { success: true };
    }
}
