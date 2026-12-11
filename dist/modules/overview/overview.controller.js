import { OverviewService } from './overview.service.js';
export const getKpis = async (req, res) => {
    try {
        const hospitalId = req.user?.hospitalId || req.account?.id || 'hosp_default';
        const roleScope = req.query.role || 'CEO';
        const data = await OverviewService.getKpis(hospitalId, roleScope);
        return res.status(200).json({ success: true, data });
    }
    catch (err) {
        return res.status(500).json({ success: false, message: err.message });
    }
};
export const getCensus = async (req, res) => {
    try {
        const hospitalId = req.user?.hospitalId || req.account?.id || 'hosp_default';
        const date = req.query.date;
        const data = await OverviewService.getCensus(hospitalId, date);
        return res.status(200).json({ success: true, data });
    }
    catch (err) {
        return res.status(500).json({ success: false, message: err.message });
    }
};
export const getAlerts = async (req, res) => {
    try {
        const hospitalId = req.user?.hospitalId || req.account?.id || 'hosp_default';
        const status = req.query.status || 'open';
        const data = await OverviewService.getAlerts(hospitalId, status);
        return res.status(200).json({ success: true, data });
    }
    catch (err) {
        return res.status(500).json({ success: false, message: err.message });
    }
};
export const acknowledgeAlert = async (req, res) => {
    try {
        const userId = req.user?.id || 'user_admin';
        const data = await OverviewService.acknowledgeAlert(req.params.id, userId);
        return res.status(200).json({ success: true, data });
    }
    catch (err) {
        return res.status(400).json({ success: false, message: err.message });
    }
};
export const getForecasts = async (req, res) => {
    try {
        const hospitalId = req.user?.hospitalId || req.account?.id || 'hosp_default';
        const data = await OverviewService.getForecasts(hospitalId);
        return res.status(200).json({ success: true, data });
    }
    catch (err) {
        return res.status(500).json({ success: false, message: err.message });
    }
};
