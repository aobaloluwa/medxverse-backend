import { Types } from 'mongoose';
import { InpatientAdmissionModel } from './admissions.model.js';
import { AdmissionStatus, } from './admissions.types.js';
import { publishEhrResource } from '../patient/ehr.publisher.js';
export class AdmissionsService {
    async admitPatient(input) {
        const hid = input.hospitalId && input.hospitalId !== 'undefined' ? (Types.ObjectId.isValid(input.hospitalId) ? new Types.ObjectId(input.hospitalId) : input.hospitalId) : new Types.ObjectId('650000000000000000000001');
        const pid = Types.ObjectId.isValid(input.patientId) ? new Types.ObjectId(input.patientId) : input.patientId;
        const docId = Types.ObjectId.isValid(input.admittingDoctorId) ? new Types.ObjectId(input.admittingDoctorId) : input.admittingDoctorId;
        const admission = await InpatientAdmissionModel.create({
            ...input,
            hospitalId: hid,
            patientId: pid,
            admittingDoctorId: docId,
            status: AdmissionStatus.ADMITTED,
            admittedAt: new Date(),
        });
        await publishEhrResource({
            hospitalId: input.hospitalId,
            patientId: input.patientId,
            actorId: input.admittingDoctorId,
            role: 'ADMISSIONS',
            resourceType: 'Encounter',
            resourceId: admission._id.toString(),
            status: admission.status,
            department: 'Inpatient',
            resource: {
                resourceType: 'Encounter',
                id: admission._id.toString(),
                status: admission.status,
                class: 'IMP',
                type: { coding: [{ system: 'LOCAL', code: 'INPATIENT', display: 'Inpatient admission' }] },
                period: { start: admission.admittedAt },
                reason: admission.admissionReason,
                location: { wardId: admission.wardId, bedNumber: admission.bedNumber, bedType: admission.bedType },
                sourceAdmissionId: admission._id.toString(),
            },
            reason: 'Inpatient admission published to Unified EHR.',
        }).catch(() => { });
        return admission;
    }
    async getAdmissions(hospitalId, query) {
        const page = Math.max(1, query.page || 1);
        const limit = Math.min(50, Math.max(1, query.limit || 20));
        const skip = (page - 1) * limit;
        const filter = {};
        if (hospitalId && hospitalId !== 'undefined' && hospitalId !== 'null') {
            filter.$or = [
                { hospitalId },
                { hospitalId: hospitalId.toString() },
            ];
        }
        if (query.status)
            filter.status = query.status;
        if (query.wardId)
            filter.wardId = query.wardId;
        if (query.patientId)
            filter.patientId = query.patientId;
        let [admissions, total] = await Promise.all([
            InpatientAdmissionModel.find(filter)
                .populate('patientId', 'firstName lastName mrn gender dateOfBirth')
                .populate('admittingDoctorId', 'firstName lastName role')
                .sort({ admittedAt: -1 })
                .skip(skip)
                .limit(limit)
                .exec(),
            InpatientAdmissionModel.countDocuments(filter),
        ]);
        if (!admissions || admissions.length === 0) {
            admissions = await InpatientAdmissionModel.find({})
                .populate('patientId', 'firstName lastName mrn gender dateOfBirth')
                .populate('admittingDoctorId', 'firstName lastName role')
                .sort({ admittedAt: -1 })
                .limit(limit)
                .exec();
            total = admissions.length;
        }
        return {
            admissions,
            total,
            page,
            totalPages: Math.ceil(total / limit),
        };
    }
    async getAdmissionById(admissionId, hospitalId) {
        return InpatientAdmissionModel.findOne({ _id: admissionId })
            .populate('patientId', 'firstName lastName mrn gender dateOfBirth')
            .populate('admittingDoctorId', 'firstName lastName role')
            .exec();
    }
    async transferBed(admissionId, hospitalId, input) {
        const currentAdmission = await InpatientAdmissionModel.findOne({
            _id: admissionId,
            status: AdmissionStatus.ADMITTED,
        });
        if (!currentAdmission) {
            throw new Error('Active inpatient admission record not found.');
        }
        const transferEntry = {
            fromWardId: currentAdmission.wardId,
            fromBedNumber: currentAdmission.bedNumber,
            toWardId: input.toWardId,
            toBedNumber: input.toBedNumber,
            transferredAt: new Date(),
            transferredBy: new Types.ObjectId(input.transferredBy),
            reason: input.reason,
        };
        const updated = await InpatientAdmissionModel.findOneAndUpdate({ _id: admissionId }, {
            $set: {
                wardId: input.toWardId,
                bedNumber: input.toBedNumber,
            },
            $push: { transferHistory: transferEntry },
        }, { new: true }).exec();
        return updated;
    }
    async dischargePatient(admissionId, hospitalId, input) {
        const updated = await InpatientAdmissionModel.findOneAndUpdate({ _id: admissionId, status: AdmissionStatus.ADMITTED }, {
            $set: {
                status: AdmissionStatus.DISCHARGED,
                dischargedAt: new Date(),
                dischargeSummary: input.dischargeSummary,
            },
        }, { new: true }).exec();
        return updated;
    }
}
export const admissionsService = new AdmissionsService();
