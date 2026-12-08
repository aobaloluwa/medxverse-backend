import { Types } from 'mongoose';
import { IncidentReportModel, ConsentFormModel, BirthDeathRecordModel, DiseaseSurveillanceLogModel, NdpaAuditLogModel, } from './quality-compliance.model.js';
import { IncidentSeverity, } from './quality-compliance.types.js';
export class QualityComplianceService {
    // --- Incident Reporting ---
    async createIncident(input) {
        return IncidentReportModel.create({
            ...input,
            patientId: input.patientId ? new Types.ObjectId(input.patientId) : undefined,
            reportedBy: new Types.ObjectId(input.reportedBy),
            severity: input.severity || IncidentSeverity.MODERATE,
            incidentDate: new Date(),
        });
    }
    async getIncidents(hospitalId) {
        return IncidentReportModel.find({ hospitalId })
            .populate('patientId', 'firstName lastName mrn')
            .populate('reportedBy', 'firstName lastName role')
            .sort({ incidentDate: -1 })
            .limit(50)
            .exec();
    }
    // --- Consent Forms ---
    async createConsentForm(input) {
        return ConsentFormModel.create({
            ...input,
            patientId: new Types.ObjectId(input.patientId),
            doctorSignatureId: new Types.ObjectId(input.doctorSignatureId),
            status: 'SIGNED',
            signedAt: new Date(),
        });
    }
    async getConsentForms(hospitalId) {
        return ConsentFormModel.find({ hospitalId })
            .populate('patientId', 'firstName lastName mrn')
            .populate('doctorSignatureId', 'firstName lastName role')
            .sort({ signedAt: -1 })
            .limit(50)
            .exec();
    }
    // --- Birth & Death Registry ---
    generateCertificateNumber(type) {
        const prefix = type === 'BIRTH' ? 'BRT-' : 'DTH-';
        const rand = Math.floor(10000 + Math.random() * 90000);
        return `${prefix}${rand}`;
    }
    async createBirthDeathRecord(input) {
        const certificateNumber = this.generateCertificateNumber(input.type);
        return BirthDeathRecordModel.create({
            ...input,
            certificateNumber,
            patientId: input.patientId ? new Types.ObjectId(input.patientId) : undefined,
            attendingPhysicianId: new Types.ObjectId(input.attendingPhysicianId),
            mohNotified: true,
        });
    }
    async getBirthDeathRecords(hospitalId) {
        return BirthDeathRecordModel.find({ hospitalId })
            .populate('patientId', 'firstName lastName mrn')
            .populate('attendingPhysicianId', 'firstName lastName role')
            .sort({ eventDate: -1 })
            .limit(50)
            .exec();
    }
    // --- Disease Surveillance ---
    async createSurveillanceLog(input) {
        return DiseaseSurveillanceLogModel.create({
            ...input,
            patientId: new Types.ObjectId(input.patientId),
            reportedBy: new Types.ObjectId(input.reportedBy),
            mohNotified: true,
            ncdcNotifiedAt: new Date(),
        });
    }
    async getSurveillanceLogs(hospitalId) {
        return DiseaseSurveillanceLogModel.find({ hospitalId })
            .populate('patientId', 'firstName lastName mrn dateOfBirth phone address')
            .populate('reportedBy', 'firstName lastName role')
            .sort({ createdAt: -1 })
            .limit(50)
            .exec();
    }
    // --- NDPA Audit Trail ---
    async logNdpaAudit(input) {
        return NdpaAuditLogModel.create({
            ...input,
            userId: new Types.ObjectId(input.userId),
            performedAt: new Date(),
        });
    }
    async getNdpaAuditLogs(hospitalId) {
        return NdpaAuditLogModel.find({ hospitalId })
            .populate('userId', 'firstName lastName role email')
            .sort({ performedAt: -1 })
            .limit(100)
            .exec();
    }
    // --- Stats Summary ---
    async getQualityStats(hospitalId) {
        const [openIncidentsCount, signedConsentsCount, registeredBirthsCount, registeredDeathsCount, activeSurveillanceCases] = await Promise.all([
            IncidentReportModel.countDocuments({ hospitalId, investigationStatus: { $ne: 'CLOSED' } }),
            ConsentFormModel.countDocuments({ hospitalId, status: 'SIGNED' }),
            BirthDeathRecordModel.countDocuments({ hospitalId, type: 'BIRTH' }),
            BirthDeathRecordModel.countDocuments({ hospitalId, type: 'DEATH' }),
            DiseaseSurveillanceLogModel.countDocuments({ hospitalId }),
        ]);
        return {
            openIncidentsCount,
            signedConsentsCount,
            registeredBirthsCount,
            registeredDeathsCount,
            activeSurveillanceCases,
        };
    }
}
export const qualityComplianceService = new QualityComplianceService();
