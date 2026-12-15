import { Types } from 'mongoose';
import { ConsultationModel } from './consultation.model.js';
import { ConsultationStatus, } from './consultation.types.js';
import { publishEhrResource } from '../patient/ehr.publisher.js';
export class ConsultationService {
    static async createConsultation(hospitalId, doctorId, dto) {
        const consultation = await ConsultationModel.create({
            hospitalId: new Types.ObjectId(hospitalId),
            patientId: new Types.ObjectId(dto.patientId),
            doctorId: new Types.ObjectId(doctorId),
            appointmentId: dto.appointmentId ? new Types.ObjectId(dto.appointmentId) : undefined,
            encounterType: dto.encounterType,
            chiefComplaint: dto.chiefComplaint,
            visitType: dto.visitType,
            encounterNumber: dto.encounterNumber,
            paymentStatus: dto.paymentStatus,
            consultingDoctor: dto.consultingDoctor,
            referringDoctor: dto.referringDoctor,
            triage: dto.triage,
            hpc: dto.hpc,
            historyOfPresentIllness: dto.historyOfPresentIllness,
            medicalHistory: dto.medicalHistory,
            physicalExamination: dto.physicalExamination,
            provisionalDiagnoses: dto.provisionalDiagnoses || [],
            differentialDiagnoses: dto.differentialDiagnoses || [],
            investigations: dto.investigations || [],
            finalDiagnosis: dto.finalDiagnosis,
            treatmentPlan: dto.treatmentPlan,
            prescriptions: dto.prescriptions || [],
            nonPharmacological: dto.nonPharmacological,
            proceduresAndInterventions: dto.proceduresAndInterventions,
            referrals: dto.referrals,
            counsellingNotes: dto.counsellingNotes,
            followUpDate: dto.followUpDate ? new Date(dto.followUpDate) : undefined,
            followUpDepartment: dto.followUpDepartment,
            clinicalDisposition: dto.clinicalDisposition,
            doctorName: dto.doctorName,
            doctorDesignation: dto.doctorDesignation,
            doctorRegistrationNumber: dto.doctorRegistrationNumber,
            digitalSignature: dto.digitalSignature,
            status: ConsultationStatus.COMPLETED,
            completedAt: new Date(),
        });
        await publishEhrResource({
            hospitalId,
            patientId: dto.patientId,
            actorId: doctorId,
            role: 'DOCTOR',
            resourceType: 'Encounter',
            resourceId: consultation._id.toString(),
            status: consultation.status,
            department: 'Consultation',
            resource: {
                resourceType: 'Encounter',
                id: consultation._id.toString(),
                status: consultation.status,
                class: 'AMB',
                type: { coding: [{ system: 'LOCAL', code: consultation.encounterType, display: consultation.encounterType }] },
                reason: consultation.chiefComplaint,
                hpc: consultation.hpc,
                medicalHistory: consultation.medicalHistory,
                physicalExamination: consultation.physicalExamination,
                provisionalDiagnoses: consultation.provisionalDiagnoses,
                differentialDiagnoses: consultation.differentialDiagnoses,
                investigations: consultation.investigations,
                finalDiagnosis: consultation.finalDiagnosis,
                treatmentPlan: consultation.treatmentPlan,
                prescriptions: consultation.prescriptions,
                followUpDate: consultation.followUpDate,
                sourceConsultationId: consultation._id.toString(),
            },
            reason: 'Complete clinical consultation published to Unified EHR.',
        });
        return consultation.populate([
            { path: 'patientId', select: 'firstName lastName mrn dateOfBirth gender bloodGroup genotype' },
            { path: 'doctorId', select: 'firstName lastName email department' },
        ]);
    }
    static async getConsultations(hospitalId, query) {
        const page = Number(query.page) || 1;
        const limit = Number(query.limit) || 10;
        const skip = (page - 1) * limit;
        const filter = { hospitalId };
        if (query.patientId) {
            filter.patientId = new Types.ObjectId(query.patientId);
        }
        if (query.doctorId) {
            filter.doctorId = new Types.ObjectId(query.doctorId);
        }
        if (query.status) {
            filter.status = query.status;
        }
        if (query.encounterType) {
            filter.encounterType = query.encounterType;
        }
        const [consultations, total] = await Promise.all([
            ConsultationModel.find(filter)
                .populate('patientId', 'firstName lastName mrn dateOfBirth gender')
                .populate('doctorId', 'firstName lastName email department')
                .sort({ createdAt: -1 })
                .skip(skip)
                .limit(limit),
            ConsultationModel.countDocuments(filter),
        ]);
        return {
            consultations,
            total,
            page,
            limit,
            pages: Math.ceil(total / limit),
        };
    }
    static async getConsultationById(hospitalId, consultationId) {
        const consultation = await ConsultationModel.findOne({
            _id: consultationId,
            hospitalId,
        }).populate([
            { path: 'patientId', select: 'firstName lastName mrn dateOfBirth gender bloodGroup genotype allergies medicalHistory' },
            { path: 'doctorId', select: 'firstName lastName email department' },
            { path: 'appointmentId', select: 'appointmentDate startTime type' },
        ]);
        if (!consultation) {
            const error = new Error('Consultation record not found.');
            error.statusCode = 404;
            throw error;
        }
        return consultation;
    }
    static async updateConsultation(hospitalId, consultationId, dto) {
        const consultation = await this.getConsultationById(hospitalId, consultationId);
        Object.assign(consultation, dto);
        if (dto.followUpDate)
            consultation.followUpDate = new Date(dto.followUpDate);
        if (dto.status !== undefined) {
            consultation.status = dto.status;
            if (dto.status === ConsultationStatus.COMPLETED && !consultation.completedAt) {
                consultation.completedAt = new Date();
            }
        }
        await consultation.save();
        return consultation;
    }
}
