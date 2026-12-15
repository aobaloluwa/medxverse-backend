import { Request, Response, NextFunction } from 'express';
import { DepartmentService } from './department.service.js';

interface AuthenticatedRequest extends Request {
  account?: {
    id?: string;
    accountId?: string;
    hospitalId?: string;
    hospital?: string;
    _id?: string;
  };
  user?: {
    id?: string;
    accountId?: string;
    hospitalId?: string;
    hospital?: string;
    _id?: string;
  };
}

export class DepartmentController {
  private static getHospitalId(req: Request): string | null {
    const authenticated = req as AuthenticatedRequest;
    const account = authenticated.account;
    const user = authenticated.user;

    return (
      account?.hospitalId ??
      account?.hospital ??
      account?.accountId ??
      account?.id ??
      account?._id ??
      user?.hospitalId ??
      user?.hospital ??
      user?.accountId ??
      user?.id ??
      user?._id ??
      null
    );
  }

  static async list(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const hospitalId = DepartmentController.getHospitalId(req);
      if (!hospitalId) {
        res.status(400).json({ success: false, message: 'Hospital ID not found in token or session.' });
        return;
      }
      const departments = await DepartmentService.list(hospitalId);
      res.status(200).json({ success: true, data: departments });
    } catch (error) {
      next(error);
    }
  }

  static async create(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const hospitalId = DepartmentController.getHospitalId(req);
      if (!hospitalId) {
        res.status(400).json({ success: false, message: 'Hospital ID not found in token or session.' });
        return;
      }
      const { name, code, description } = req.body;
      if (!name || !String(name).trim()) {
        res.status(400).json({ success: false, message: 'Department name is required.' });
        return;
      }
      const department = await DepartmentService.create(hospitalId, { name, code, description });
      res.status(201).json({ success: true, data: department });
    } catch (error: any) {
      res.status(400).json({ success: false, message: error.message || 'Failed to create department' });
    }
  }

  static async update(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const hospitalId = DepartmentController.getHospitalId(req);
      if (!hospitalId) {
        res.status(400).json({ success: false, message: 'Hospital ID not found in token or session.' });
        return;
      }
      const { id } = req.params;
      const department = await DepartmentService.update(hospitalId, id, req.body);
      res.status(200).json({ success: true, data: department });
    } catch (error: any) {
      res.status(400).json({ success: false, message: error.message || 'Failed to update department' });
    }
  }

  static async remove(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const hospitalId = DepartmentController.getHospitalId(req);
      if (!hospitalId) {
        res.status(400).json({ success: false, message: 'Hospital ID not found in token or session.' });
        return;
      }
      const { id } = req.params;
      const result = await DepartmentService.remove(hospitalId, id);
      res.status(200).json({ success: true, data: result });
    } catch (error: any) {
      res.status(400).json({ success: false, message: error.message || 'Failed to delete department' });
    }
  }
}
