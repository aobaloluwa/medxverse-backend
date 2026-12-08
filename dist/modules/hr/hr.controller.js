import { hrService } from './hr.service.js';
export class HrController {
    // Recruitment
    async createApplication(req, res, next) {
        try {
            const hospitalId = req.user?.hospitalId || req.body.hospitalId;
            if (!hospitalId) {
                res.status(400).json({ success: false, message: 'Hospital ID is required.' });
                return;
            }
            const app = await hrService.createJobApplication({ ...req.body, hospitalId });
            res.status(201).json({ success: true, message: 'Job application created.', data: app });
        }
        catch (error) {
            next(error);
        }
    }
    async getApplications(req, res, next) {
        try {
            const hospitalId = req.user?.hospitalId || req.query.hospitalId;
            const apps = await hrService.getJobApplications(hospitalId);
            res.status(200).json({ success: true, data: apps });
        }
        catch (error) {
            next(error);
        }
    }
    async updateApplicationStage(req, res, next) {
        try {
            const hospitalId = req.user?.hospitalId || req.body.hospitalId;
            const { stage } = req.body;
            const updated = await hrService.updateApplicationStage(req.params.id, hospitalId, stage);
            res.status(200).json({ success: true, message: 'Application stage updated.', data: updated });
        }
        catch (error) {
            next(error);
        }
    }
    // Leave
    async createLeave(req, res, next) {
        try {
            const hospitalId = req.user?.hospitalId || req.body.hospitalId;
            const leave = await hrService.createLeaveRequest({ ...req.body, hospitalId });
            res.status(201).json({ success: true, message: 'Leave request submitted.', data: leave });
        }
        catch (error) {
            next(error);
        }
    }
    async getLeave(req, res, next) {
        try {
            const hospitalId = req.user?.hospitalId || req.query.hospitalId;
            const requests = await hrService.getLeaveRequests(hospitalId);
            res.status(200).json({ success: true, data: requests });
        }
        catch (error) {
            next(error);
        }
    }
    async updateLeaveStatus(req, res, next) {
        try {
            const hospitalId = req.user?.hospitalId || req.body.hospitalId;
            const approvedBy = req.user?.userId || req.body.approvedBy || '650000000000000000000001';
            const { status, rejectionReason } = req.body;
            const updated = await hrService.updateLeaveStatus(req.params.id, hospitalId, status, approvedBy, rejectionReason);
            res.status(200).json({ success: true, message: 'Leave status updated.', data: updated });
        }
        catch (error) {
            next(error);
        }
    }
    // Licenses
    async createLicense(req, res, next) {
        try {
            const hospitalId = req.user?.hospitalId || req.body.hospitalId;
            const license = await hrService.createLicenseCredential({ ...req.body, hospitalId });
            res.status(201).json({ success: true, message: 'License credential recorded.', data: license });
        }
        catch (error) {
            next(error);
        }
    }
    async getLicenses(req, res, next) {
        try {
            const hospitalId = req.user?.hospitalId || req.query.hospitalId;
            const licenses = await hrService.getLicenseCredentials(hospitalId);
            res.status(200).json({ success: true, data: licenses });
        }
        catch (error) {
            next(error);
        }
    }
    // CME
    async createCme(req, res, next) {
        try {
            const hospitalId = req.user?.hospitalId || req.body.hospitalId;
            const cme = await hrService.createCmeCourse({ ...req.body, hospitalId });
            res.status(201).json({ success: true, message: 'MedxLearn CME course logged.', data: cme });
        }
        catch (error) {
            next(error);
        }
    }
    async getCme(req, res, next) {
        try {
            const hospitalId = req.user?.hospitalId || req.query.hospitalId;
            const courses = await hrService.getCmeCourses(hospitalId);
            res.status(200).json({ success: true, data: courses });
        }
        catch (error) {
            next(error);
        }
    }
    // Appraisals
    async createAppraisal(req, res, next) {
        try {
            const hospitalId = req.user?.hospitalId || req.body.hospitalId;
            const reviewerId = req.user?.userId || req.body.reviewerId || '650000000000000000000001';
            const appraisal = await hrService.createAppraisal({ ...req.body, hospitalId, reviewerId });
            res.status(201).json({ success: true, message: 'Performance appraisal saved.', data: appraisal });
        }
        catch (error) {
            next(error);
        }
    }
    async getAppraisals(req, res, next) {
        try {
            const hospitalId = req.user?.hospitalId || req.query.hospitalId;
            const appraisals = await hrService.getAppraisals(hospitalId);
            res.status(200).json({ success: true, data: appraisals });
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
            const stats = await hrService.getHrStats(hospitalId);
            res.status(200).json({ success: true, data: stats });
        }
        catch (error) {
            next(error);
        }
    }
}
export const hrController = new HrController();
