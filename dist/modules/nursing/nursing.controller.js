import { nursingService } from './nursing.service.js';
export class NursingController {
    // MAR
    async createMarLog(req, res, next) {
        try {
            const hospitalId = req.user?.hospitalId || req.body.hospitalId;
            if (!hospitalId) {
                res.status(400).json({ success: false, message: 'Hospital ID is required.' });
                return;
            }
            const log = await nursingService.createMarLog({
                ...req.body,
                hospitalId,
                administeredBy: req.user?.userId,
            });
            res.status(201).json({ success: true, message: 'MAR log created successfully.', data: log });
        }
        catch (error) {
            next(error);
        }
    }
    async getMarLogs(req, res, next) {
        try {
            const hospitalId = req.user?.hospitalId || req.query.hospitalId;
            if (!hospitalId) {
                res.status(400).json({ success: false, message: 'Hospital ID is required.' });
                return;
            }
            const result = await nursingService.getMarLogs(hospitalId, {
                patientId: req.query.patientId,
                status: req.query.status,
            });
            res.status(200).json({ success: true, data: result.logs, total: result.total });
        }
        catch (error) {
            next(error);
        }
    }
    async updateMarStatus(req, res, next) {
        try {
            const hospitalId = req.user?.hospitalId || req.body.hospitalId;
            const administeredBy = req.user?.userId || req.body.administeredBy || '650000000000000000000001';
            const { status, reasonHeldOrRefused } = req.body;
            if (!status) {
                res.status(400).json({ success: false, message: 'Status is required.' });
                return;
            }
            const updated = await nursingService.updateMarStatus(req.params.id, hospitalId, status, administeredBy, reasonHeldOrRefused);
            if (!updated) {
                res.status(404).json({ success: false, message: 'MAR entry not found.' });
                return;
            }
            res.status(200).json({ success: true, message: 'MAR status updated successfully.', data: updated });
        }
        catch (error) {
            next(error);
        }
    }
    // Nursing Notes & Handover
    async createNursingNote(req, res, next) {
        try {
            const hospitalId = req.user?.hospitalId || req.body.hospitalId;
            const nurseId = req.user?.userId || req.body.nurseId || '650000000000000000000001';
            if (!hospitalId) {
                res.status(400).json({ success: false, message: 'Hospital ID is required.' });
                return;
            }
            const note = await nursingService.createNursingNote({
                ...req.body,
                hospitalId,
                nurseId,
            });
            res.status(201).json({ success: true, message: 'Nursing note created.', data: note });
        }
        catch (error) {
            next(error);
        }
    }
    async getNursingNotes(req, res, next) {
        try {
            const hospitalId = req.user?.hospitalId || req.query.hospitalId;
            if (!hospitalId) {
                res.status(400).json({ success: false, message: 'Hospital ID is required.' });
                return;
            }
            const result = await nursingService.getNursingNotes(hospitalId, {
                patientId: req.query.patientId,
                shiftType: req.query.shiftType,
            });
            res.status(200).json({ success: true, data: result.notes, total: result.total });
        }
        catch (error) {
            next(error);
        }
    }
    // Fluid Balance
    async createFluidBalance(req, res, next) {
        try {
            const hospitalId = req.user?.hospitalId || req.body.hospitalId;
            const recordedBy = req.user?.userId || req.body.recordedBy || '650000000000000000000001';
            const entry = await nursingService.createFluidBalance({
                ...req.body,
                hospitalId,
                recordedBy,
            });
            res.status(201).json({ success: true, message: 'Fluid balance recorded.', data: entry });
        }
        catch (error) {
            next(error);
        }
    }
    async getFluidBalance(req, res, next) {
        try {
            const hospitalId = req.user?.hospitalId || req.query.hospitalId;
            const patientId = req.params.patientId || req.query.patientId;
            if (!hospitalId || !patientId) {
                res.status(400).json({ success: false, message: 'Hospital ID and Patient ID are required.' });
                return;
            }
            const result = await nursingService.getFluidBalanceLogs(hospitalId, patientId);
            res.status(200).json({ success: true, data: result });
        }
        catch (error) {
            next(error);
        }
    }
    // Station Summary
    async getStationSummary(req, res, next) {
        try {
            const hospitalId = req.user?.hospitalId || req.query.hospitalId;
            if (!hospitalId) {
                res.status(400).json({ success: false, message: 'Hospital ID is required.' });
                return;
            }
            const summary = await nursingService.getStationSummary(hospitalId);
            res.status(200).json({ success: true, data: summary });
        }
        catch (error) {
            next(error);
        }
    }
}
export const nursingController = new NursingController();
