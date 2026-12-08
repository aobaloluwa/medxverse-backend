import { PhysioService } from './physiotherapy.service.js';
export const getPhysioSessions = async (req, res) => {
    try {
        const hospitalId = req.user?.hospitalId || req.account?.id;
        const sessions = await PhysioService.getSessions(hospitalId, req.query);
        return res.status(200).json({ success: true, data: sessions });
    }
    catch (err) {
        return res.status(500).json({ success: false, message: err.message });
    }
};
export const createPhysioSession = async (req, res) => {
    try {
        const hospitalId = req.user?.hospitalId || req.account?.id;
        const session = await PhysioService.createSession({ ...req.body, hospitalId });
        return res.status(201).json({ success: true, data: session });
    }
    catch (err) {
        return res.status(400).json({ success: false, message: err.message });
    }
};
export const updatePhysioSession = async (req, res) => {
    try {
        const session = await PhysioService.updateSession(req.params.id, req.body);
        return res.status(200).json({ success: true, data: session });
    }
    catch (err) {
        return res.status(400).json({ success: false, message: err.message });
    }
};
