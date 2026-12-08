import { Request, Response } from 'express';
import { CssdService } from './cssd.service.js';

export const getCssdBatches = async (req: Request, res: Response) => {
  try {
    const hospitalId = (req as any).user?.hospitalId || (req as any).account?.id;
    const batches = await CssdService.getBatches(hospitalId, req.query);
    return res.status(200).json({ success: true, data: batches });
  } catch (err: any) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

export const createCssdBatch = async (req: Request, res: Response) => {
  try {
    const hospitalId = (req as any).user?.hospitalId || (req as any).account?.id;
    const batch = await CssdService.createBatch({ ...req.body, hospitalId });
    return res.status(201).json({ success: true, data: batch });
  } catch (err: any) {
    return res.status(400).json({ success: false, message: err.message });
  }
};

export const updateCssdBatch = async (req: Request, res: Response) => {
  try {
    const batch = await CssdService.updateBatch(req.params.id, req.body);
    return res.status(200).json({ success: true, data: batch });
  } catch (err: any) {
    return res.status(400).json({ success: false, message: err.message });
  }
};
