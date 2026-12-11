import { Request, Response } from 'express';
import { OverviewService } from './overview.service.js';

export const getKpis = async (req: Request, res: Response) => {
  try {
    const hospitalId = (req as any).user?.hospitalId || (req as any).account?.id || 'hosp_default';
    const roleScope = (req.query.role as string) || 'CEO';
    const data = await OverviewService.getKpis(hospitalId, roleScope);
    return res.status(200).json({ success: true, data });
  } catch (err: any) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

export const getCensus = async (req: Request, res: Response) => {
  try {
    const hospitalId = (req as any).user?.hospitalId || (req as any).account?.id || 'hosp_default';
    const date = req.query.date as string;
    const data = await OverviewService.getCensus(hospitalId, date);
    return res.status(200).json({ success: true, data });
  } catch (err: any) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

export const getAlerts = async (req: Request, res: Response) => {
  try {
    const hospitalId = (req as any).user?.hospitalId || (req as any).account?.id || 'hosp_default';
    const status = (req.query.status as string) || 'open';
    const data = await OverviewService.getAlerts(hospitalId, status);
    return res.status(200).json({ success: true, data });
  } catch (err: any) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

export const acknowledgeAlert = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user?.id || 'user_admin';
    const data = await OverviewService.acknowledgeAlert(req.params.id, userId);
    return res.status(200).json({ success: true, data });
  } catch (err: any) {
    return res.status(400).json({ success: false, message: err.message });
  }
};

export const getForecasts = async (req: Request, res: Response) => {
  try {
    const hospitalId = (req as any).user?.hospitalId || (req as any).account?.id || 'hosp_default';
    const data = await OverviewService.getForecasts(hospitalId);
    return res.status(200).json({ success: true, data });
  } catch (err: any) {
    return res.status(500).json({ success: false, message: err.message });
  }
};
