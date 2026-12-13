import { Request, Response, NextFunction } from 'express';
import { systemReportsService } from './system-reports.service.js';
import { BackupLogModel } from './system-reports.model.js';

export class SystemReportsController {
  private static getHospitalId(req: Request): string {
    const user = (req as any).user;
    return (
      user?.hospitalId ||
      req.body?.hospitalId ||
      req.query?.hospitalId ||
      user?.accountId ||
      user?.id ||
      user?._id ||
      '650000000000000000000001'
    );
  }

  // Branches
  public async createBranch(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const hospitalId = SystemReportsController.getHospitalId(req);
      const branch = await systemReportsService.createBranch({ ...req.body, hospitalId });
      res.status(201).json({ success: true, message: 'Hospital branch registered.', data: branch });
    } catch (error: any) {
      next(error);
    }
  }

  public async getBranches(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const hospitalId = SystemReportsController.getHospitalId(req);
      const branches = await systemReportsService.getBranches(hospitalId);
      res.status(200).json({ success: true, data: branches });
    } catch (error: any) {
      next(error);
    }
  }

  // RBAC
  public async createRbacRole(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const hospitalId = SystemReportsController.getHospitalId(req);
      const role = await systemReportsService.createRbacRole({ ...req.body, hospitalId });
      res.status(201).json({ success: true, message: 'RBAC role created.', data: role });
    } catch (error: any) {
      next(error);
    }
  }

  public async getRbacRoles(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const hospitalId = SystemReportsController.getHospitalId(req);
      const roles = await systemReportsService.getRbacRoles(hospitalId);
      res.status(200).json({ success: true, data: roles });
    } catch (error: any) {
      next(error);
    }
  }

  // Integrations
  public async getIntegrations(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const hospitalId = SystemReportsController.getHospitalId(req);
      const gateways = await systemReportsService.getIntegrations(hospitalId);
      res.status(200).json({ success: true, data: gateways });
    } catch (error: any) {
      next(error);
    }
  }

  // Backups
  public async triggerBackup(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const hospitalId = SystemReportsController.getHospitalId(req);
      const backup = await systemReportsService.triggerManualBackup(hospitalId);
      res.status(201).json({ success: true, message: 'Manual database backup generated.', data: backup });
    } catch (error: any) {
      next(error);
    }
  }

  public async getBackups(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const hospitalId = SystemReportsController.getHospitalId(req);
      const logs = await systemReportsService.getBackupLogs(hospitalId);
      res.status(200).json({ success: true, data: logs });
    } catch (error: any) {
      next(error);
    }
  }

  public async downloadBackup(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const hospitalId = SystemReportsController.getHospitalId(req);
      const backupId = req.params.id;
      const archive = await systemReportsService.generateHospitalBackupJson(hospitalId);
      res.setHeader('Content-Type', 'application/json');
      res.setHeader('Content-Disposition', `attachment; filename="medxverse_hospital_backup_${backupId}.json"`);
      res.status(200).send(JSON.stringify(archive, null, 2));
    } catch (error: any) {
      next(error);
    }
  }

  // Support Tickets
  public async createTicket(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const hospitalId = SystemReportsController.getHospitalId(req);
      const requestedBy = (req as any).user?.userId || req.body.requestedBy || '650000000000000000000001';
      const ticket = await systemReportsService.createSupportTicket({ ...req.body, hospitalId, requestedBy });
      res.status(201).json({ success: true, message: 'Support ticket submitted.', data: ticket });
    } catch (error: any) {
      next(error);
    }
  }

  public async getTickets(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const hospitalId = SystemReportsController.getHospitalId(req);
      const tickets = await systemReportsService.getSupportTickets(hospitalId);
      res.status(200).json({ success: true, data: tickets });
    } catch (error: any) {
      next(error);
    }
  }

  // Stats
  public async getStats(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const hospitalId = SystemReportsController.getHospitalId(req);
      const stats = await systemReportsService.getSystemStats(hospitalId);
      res.status(200).json({ success: true, data: stats });
    } catch (error: any) {
      next(error);
    }
  }
}

export const systemReportsController = new SystemReportsController();
