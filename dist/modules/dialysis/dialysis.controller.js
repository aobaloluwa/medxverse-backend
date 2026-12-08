import { DialysisService } from './dialysis.service.js';
export const getDialysisSessions = async (req, res) => {
    try {
        const hospitalId = req.user?.hospitalId || req.account?.id;
        const sessions = await DialysisService.getSessions(hospitalId, req.query);
        return res.status(200).json({ success: true, data: sessions });
    }
    catch (err) {
        return res.status(500).json({ success: false, message: err.message });
    }
};
export const createDialysisSession = async (req, res) => {
    try {
        const hospitalId = req.user?.hospitalId || req.account?.id;
        const session = await DialysisService.createSession({ ...req.body, hospitalId });
        return res.status(201).json({ success: true, data: session });
    }
    catch (err) {
        return res.status(400).json({ success: false, message: err.message });
    }
};
export const updateDialysisSession = async (req, res) => {
    try {
        const session = await DialysisService.updateSession(req.params.id, req.body);
        return res.status(200).json({ success: true, data: session });
    }
    catch (err) {
        return res.status(400).json({ success: false, message: err.message });
    }
};
