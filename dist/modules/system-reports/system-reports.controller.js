import { systemReportsService } from './system-reports.service.js';
export class SystemReportsController {
    static getHospitalId(req) {
        const user = req.user;
        return (user?.hospitalId ||
            req.body?.hospitalId ||
            req.query?.hospitalId ||
            user?.accountId ||
            user?.id ||
            user?._id ||
            '650000000000000000000001');
    }
    // Branches
    async createBranch(req, res, next) {
        try {
            const hospitalId = SystemReportsController.getHospitalId(req);
            const branch = await systemReportsService.createBranch({ ...req.body, hospitalId });
            res.status(201).json({ success: true, message: 'Hospital branch registered.', data: branch });
        }
        catch (error) {
            next(error);
        }
    }
    async getBranches(req, res, next) {
        try {
            const hospitalId = SystemReportsController.getHospitalId(req);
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
            const hospitalId = SystemReportsController.getHospitalId(req);
            const role = await systemReportsService.createRbacRole({ ...req.body, hospitalId });
            res.status(201).json({ success: true, message: 'RBAC role created.', data: role });
        }
        catch (error) {
            next(error);
        }
    }
    async getRbacRoles(req, res, next) {
        try {
            const hospitalId = SystemReportsController.getHospitalId(req);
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
            const hospitalId = SystemReportsController.getHospitalId(req);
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
            const hospitalId = SystemReportsController.getHospitalId(req);
            const backup = await systemReportsService.triggerManualBackup(hospitalId);
            res.status(201).json({ success: true, message: 'Manual database backup generated.', data: backup });
        }
        catch (error) {
            next(error);
        }
    }
    async getBackups(req, res, next) {
        try {
            const hospitalId = SystemReportsController.getHospitalId(req);
            const logs = await systemReportsService.getBackupLogs(hospitalId);
            res.status(200).json({ success: true, data: logs });
        }
        catch (error) {
            next(error);
        }
    }
    async downloadBackup(req, res, next) {
        try {
            const hospitalId = SystemReportsController.getHospitalId(req);
            const backupId = req.params.id;
            const archive = await systemReportsService.generateHospitalBackupJson(hospitalId);
            res.setHeader('Content-Type', 'application/json');
            res.setHeader('Content-Disposition', `attachment; filename="medxverse_hospital_backup_${backupId}.json"`);
            res.status(200).send(JSON.stringify(archive, null, 2));
        }
        catch (error) {
            next(error);
        }
    }
    // Support Tickets
    async createTicket(req, res, next) {
        try {
            const hospitalId = SystemReportsController.getHospitalId(req);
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
            const hospitalId = SystemReportsController.getHospitalId(req);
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
            const hospitalId = SystemReportsController.getHospitalId(req);
            const stats = await systemReportsService.getSystemStats(hospitalId);
            res.status(200).json({ success: true, data: stats });
        }
        catch (error) {
            next(error);
        }
    }
}
export const systemReportsController = new SystemReportsController();
