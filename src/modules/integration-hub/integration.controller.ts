import { Request, Response, NextFunction } from 'express';
import { integrationService } from './integration.service.js';

export interface AuthenticatedRequest extends Request {
  user: {
    _id: string;
    hospitalId: string;
    [key: string]: unknown;
  };
}

export class IntegrationController {
  public async createConnection(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const authReq = req as AuthenticatedRequest;
      const hospitalId = authReq.user.hospitalId;
      const connection = await integrationService.createConnection(hospitalId, req.body);
      res.status(201).json({ success: true, data: connection });
    } catch (error) {
      next(error);
    }
  }

  public async getConnections(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const authReq = req as AuthenticatedRequest;
      const hospitalId = authReq.user.hospitalId;
      const connections = await integrationService.getConnections(hospitalId);
      res.status(200).json({ success: true, data: connections });
    } catch (error) {
      next(error);
    }
  }

  public async getMessages(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const authReq = req as AuthenticatedRequest;
      const hospitalId = authReq.user.hospitalId;
      const page = req.query.page ? parseInt(req.query.page as string, 10) : 1;
      const limit = req.query.limit ? parseInt(req.query.limit as string, 10) : 50;
      const skip = (page - 1) * limit;

      const messages = await integrationService.getMessages(hospitalId, limit, skip);
      res.status(200).json({ success: true, data: messages });
    } catch (error) {
      next(error);
    }
  }
}

export const integrationController = new IntegrationController();