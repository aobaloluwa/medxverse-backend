import { qualityComplianceService } from './quality-compliance.service.js';
export class QualityComplianceController {
    // Incidents
    async createIncident(req, res, next) {
        try {
            const hospitalId = req.user?.hospitalId || req.body.hospitalId;
            const reportedBy = req.user?.userId || req.body.reportedBy || '650000000000000000000001';
            const incident = await qualityComplianceService.createIncident({ ...req.body, hospitalId, reportedBy });
            res.status(201).json({ success: true, message: 'Adverse incident logged.', data: incident });
        }
        catch (error) {
            next(error);
        }
    }
    async getIncidents(req, res, next) {
        try {
            const hospitalId = req.user?.hospitalId || req.query.hospitalId;
            const incidents = await qualityComplianceService.getIncidents(hospitalId);
            res.status(200).json({ success: true, data: incidents });
        }
        catch (error) {
            next(error);
        }
    }
    // Consents
    async createConsent(req, res, next) {
        try {
            const hospitalId = req.user?.hospitalId || req.body.hospitalId;
            const doctorSignatureId = req.user?.userId || req.body.doctorSignatureId || '650000000000000000000001';
            const consent = await qualityComplianceService.createConsentForm({ ...req.body, hospitalId, doctorSignatureId });
            res.status(201).json({ success: true, message: 'Consent form signed.', data: consent });
        }
        catch (error) {
            next(error);
        }
    }
    async getConsents(req, res, next) {
        try {
            const hospitalId = req.user?.hospitalId || req.query.hospitalId;
            const consents = await qualityComplianceService.getConsentForms(hospitalId);
            res.status(200).json({ success: true, data: consents });
        }
        catch (error) {
            next(error);
        }
    }
    // Birth & Death
    async createBirthDeath(req, res, next) {
        try {
            const hospitalId = req.user?.hospitalId || req.body.hospitalId;
            const attendingPhysicianId = req.user?.userId || req.body.attendingPhysicianId || '650000000000000000000001';
            const record = await qualityComplianceService.createBirthDeathRecord({ ...req.body, hospitalId, attendingPhysicianId });
            res.status(201).json({ success: true, message: 'Birth/Death certificate issued.', data: record });
        }
        catch (error) {
            next(error);
        }
    }
    async getBirthDeath(req, res, next) {
        try {
            const hospitalId = req.user?.hospitalId || req.query.hospitalId;
            const records = await qualityComplianceService.getBirthDeathRecords(hospitalId);
            res.status(200).json({ success: true, data: records });
        }
        catch (error) {
            next(error);
        }
    }
    // Disease Surveillance
    async createSurveillance(req, res, next) {
        try {
            const hospitalId = req.user?.hospitalId || req.body.hospitalId;
            const reportedBy = req.user?.userId || req.body.reportedBy || '650000000000000000000001';
            const log = await qualityComplianceService.createSurveillanceLog({ ...req.body, hospitalId, reportedBy });
            res.status(201).json({ success: true, message: 'Disease surveillance report logged & NCDC notified.', data: log });
        }
        catch (error) {
            next(error);
        }
    }
    async getSurveillance(req, res, next) {
        try {
            const hospitalId = req.user?.hospitalId || req.query.hospitalId;
            const logs = await qualityComplianceService.getSurveillanceLogs(hospitalId);
            res.status(200).json({ success: true, data: logs });
        }
        catch (error) {
            next(error);
        }
    }
    // NDPA Audit Logs
    async getNdpaAuditLogs(req, res, next) {
        try {
            const hospitalId = req.user?.hospitalId || req.query.hospitalId;
            const logs = await qualityComplianceService.getNdpaAuditLogs(hospitalId);
            res.status(200).json({ success: true, data: logs });
        }
        catch (error) {
            next(error);
        }
    }
    // Stats
    async getStats(req, res, next) {
        try {
            const hospitalId = req.user?.hospitalId || req.query.hospitalId;
            if (!hospitalId) {
                res.status(400).json({ success: false, message: 'Hospital ID is required.' });
                return;
            }
            const stats = await qualityComplianceService.getQualityStats(hospitalId);
            res.status(200).json({ success: true, data: stats });
        }
        catch (error) {
            next(error);
        }
    }
}
export const qualityComplianceController = new QualityComplianceController();
