import { systemReportsService } from './system-reports.service.js';
export class SystemReportsController {
    // Branches
    async createBranch(req, res, next) {
        try {
            const hospitalId = req.user?.hospitalId || req.body.hospitalId;
            if (!hospitalId) {
                res.status(400).json({ success: false, message: 'Hospital ID is required.' });
                return;
            }
            const branch = await systemReportsService.createBranch({ ...req.body, hospitalId });
            res.status(201).json({ success: true, message: 'Hospital branch registered.', data: branch });
        }
        catch (error) {
            next(error);
        }
    }
    async getBranches(req, res, next) {
        try {
            const hospitalId = req.user?.hospitalId || req.query.hospitalId;
            const branches = await systemReportsService.getBranches(hospitalId);
            res.status(200).json({ success: true, data: branches });
        }
        catch (error) {
            next(error);
        }
    }
    // RBAC
    async createRbacRole(req, res, next) {
        try {
            const hospitalId = req.user?.hospitalId || req.body.hospitalId;
            const role = await systemReportsService.createRbacRole({ ...req.body, hospitalId });
            res.status(201).json({ success: true, message: 'RBAC role created.', data: role });
        }
        catch (error) {
            next(error);
        }
    }
    async getRbacRoles(req, res, next) {
        try {
            const hospitalId = req.user?.hospitalId || req.query.hospitalId;
            const roles = await systemReportsService.getRbacRoles(hospitalId);
            res.status(200).json({ success: true, data: roles });
        }
        catch (error) {
            next(error);
        }
    }
    // Integrations
    async getIntegrations(req, res, next) {
        try {
            const hospitalId = req.user?.hospitalId || req.query.hospitalId;
            const gateways = await systemReportsService.getIntegrations(hospitalId);
            res.status(200).json({ success: true, data: gateways });
        }
        catch (error) {
            next(error);
        }
    }
    // Backups
    async triggerBackup(req, res, next) {
        try {
            const hospitalId = req.user?.hospitalId || req.body.hospitalId;
            const backup = await systemReportsService.triggerManualBackup(hospitalId);
            res.status(201).json({ success: true, message: 'Manual database backup generated.', data: backup });
        }
        catch (error) {
            next(error);
        }
    }
    async getBackups(req, res, next) {
        try {
            const hospitalId = req.user?.hospitalId || req.query.hospitalId;
            const logs = await systemReportsService.getBackupLogs(hospitalId);
            res.status(200).json({ success: true, data: logs });
        }
        catch (error) {
            next(error);
        }
    }
    // Support Tickets
    async createTicket(req, res, next) {
        try {
            const hospitalId = req.user?.hospitalId || req.body.hospitalId;
            const requestedBy = req.user?.userId || req.body.requestedBy || '650000000000000000000001';
            const ticket = await systemReportsService.createSupportTicket({ ...req.body, hospitalId, requestedBy });
            res.status(201).json({ success: true, message: 'Support ticket submitted.', data: ticket });
        }
        catch (error) {
            next(error);
        }
    }
    async getTickets(req, res, next) {
        try {
            const hospitalId = req.user?.hospitalId || req.query.hospitalId;
            const tickets = await systemReportsService.getSupportTickets(hospitalId);
            res.status(200).json({ success: true, data: tickets });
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
            const stats = await systemReportsService.getSystemStats(hospitalId);
            res.status(200).json({ success: true, data: stats });
        }
        catch (error) {
            next(error);
        }
    }
}
export const systemReportsController = new SystemReportsController();
