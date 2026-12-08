import { Request, Response } from 'express';
import { DialysisService } from './dialysis.service.js';

export const getDialysisSessions = async (req: Request, res: Response) => {
  try {
    const hospitalId = (req as any).user?.hospitalId || (req as any).account?.id;
    const sessions = await DialysisService.getSessions(hospitalId, req.query);
    return res.status(200).json({ success: true, data: sessions });
  } catch (err: any) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

export const createDialysisSession = async (req: Request, res: Response) => {
  try {
    const hospitalId = (req as any).user?.hospitalId || (req as any).account?.id;
    const session = await DialysisService.createSession({ ...req.body, hospitalId });
    return res.status(201).json({ success: true, data: session });
  } catch (err: any) {
    return res.status(400).json({ success: false, message: err.message });
  }
};

export const updateDialysisSession = async (req: Request, res: Response) => {
  try {
    const session = await DialysisService.updateSession(req.params.id, req.body);
    return res.status(200).json({ success: true, data: session });
  } catch (err: any) {
    return res.status(400).json({ success: false, message: err.message });
  }
};
