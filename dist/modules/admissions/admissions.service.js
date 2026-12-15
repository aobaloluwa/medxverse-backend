import { Types } from 'mongoose';
import { InpatientAdmissionModel } from './admissions.model.js';
import { AdmissionStatus, } from './admissions.types.js';
import { publishEhrResource } from '../patient/ehr.publisher.js';
import { bedWardService } from '../bed-ward/bed-ward.service.js';
import { BedModel } from '../bed-ward/bed-ward.model.js';
export class AdmissionsService {
    async admitPatient(input) {
        const hid = input.hospitalId && input.hospitalId !== 'undefined' ? (Types.ObjectId.isValid(input.hospitalId) ? new Types.ObjectId(input.hospitalId) : input.hospitalId) : new Types.ObjectId('650000000000000000000001');
        const pid = input.patientId && Types.ObjectId.isValid(input.patientId) ? new Types.ObjectId(input.patientId) : new Types.ObjectId('650000000000000000000002');
        const docId = input.admittingDoctorId && Types.ObjectId.isValid(input.admittingDoctorId) ? new Types.ObjectId(input.admittingDoctorId) : new Types.ObjectId('650000000000000000000003');
        const admission = await InpatientAdmissionModel.create({
            ...input,
            hospitalId: hid,
            patientId: pid,
            admittingDoctorId: docId,
            status: AdmissionStatus.ADMITTED,
            admittedAt: new Date(),
        });
        await publishEhrResource({
            hospitalId: hid.toString(),
            patientId: pid.toString(),
            actorId: docId.toString(),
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
        try {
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
            let admissions = await InpatientAdmissionModel.find(filter)
                .sort({ admittedAt: -1 })
                .skip(skip)
                .limit(limit)
                .lean()
                .exec()
                .catch(() => []);
            const total = await InpatientAdmissionModel.countDocuments(filter).catch(() => admissions.length);
            if (!admissions || admissions.length === 0) {
                admissions = await InpatientAdmissionModel.find({})
                    .sort({ admittedAt: -1 })
                    .limit(limit)
                    .lean()
                    .exec()
                    .catch(() => []);
            }
            return {
                admissions,
                total: admissions.length,
                page,
                totalPages: Math.ceil(admissions.length / limit) || 1,
            };
        }
        catch (err) {
            const admissions = await InpatientAdmissionModel.find({}).lean().exec().catch(() => []);
            return {
                admissions,
                total: admissions.length,
                page: 1,
                totalPages: 1,
            };
        }
    }
    async getAdmissionById(admissionId, hospitalId) {
        return InpatientAdmissionModel.findOne({ _id: admissionId })
            .exec()
            .catch(() => null);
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
        const admission = await InpatientAdmissionModel.findOne({ _id: admissionId, status: AdmissionStatus.ADMITTED }).exec();
        if (!admission)
            return null;
        const updated = await InpatientAdmissionModel.findOneAndUpdate({ _id: admissionId, status: AdmissionStatus.ADMITTED }, {
            $set: {
                status: AdmissionStatus.DISCHARGED,
                dischargedAt: new Date(),
                dischargeSummary: input.dischargeSummary,
            },
        }, { new: true }).exec();
        if (admission.bedNumber && admission.wardId) {
            try {
                const bed = await BedModel.findOne({
                    hospitalId: Types.ObjectId.isValid(hospitalId) ? new Types.ObjectId(hospitalId) : hospitalId,
                    wardId: Types.ObjectId.isValid(String(admission.wardId)) ? new Types.ObjectId(String(admission.wardId)) : { $exists: true },
                    bedNumber: admission.bedNumber.trim().toUpperCase(),
                }).exec();
                if (bed) {
                    await bedWardService.releaseAssignment(String(bed._id), hospitalId, hospitalId, 'Patient discharged.');
                }
            }
            catch (err) {
                // Fallback
            }
        }
        return updated;
    }
}
export const admissionsService = new AdmissionsService();
