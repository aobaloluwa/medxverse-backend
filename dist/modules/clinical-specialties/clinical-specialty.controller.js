import { clinicalSpecialtyService } from './clinical-specialty.service.js';
export class ClinicalSpecialtyController {
    async create(req, res, next) {
        try {
            const hospitalId = req.user?.hospitalId || req.body.hospitalId;
            const doctorId = req.user?.userId || req.body.doctorId;
            if (!hospitalId) {
                res.status(400).json({ success: false, message: 'Hospital ID is required.' });
                return;
            }
            if (!req.body.patientId || !req.body.specialty || !req.body.chiefComplaint) {
                res.status(400).json({
                    success: false,
                    message: 'patientId, specialty, and chiefComplaint are required.',
                });
                return;
            }
            const encounter = await clinicalSpecialtyService.createEncounter({
                ...req.body,
                hospitalId,
                doctorId: doctorId || '650000000000000000000001',
            });
            res.status(201).json({
                success: true,
                message: 'Specialty encounter recorded successfully.',
                data: encounter,
            });
        }
        catch (error) {
            next(error);
        }
    }
    async getAll(req, res, next) {
        try {
            const hospitalId = req.user?.hospitalId || req.query.hospitalId;
            if (!hospitalId) {
                res.status(400).json({ success: false, message: 'Hospital ID is required.' });
                return;
            }
            const query = {
                page: req.query.page ? parseInt(req.query.page, 10) : undefined,
                limit: req.query.limit ? parseInt(req.query.limit, 10) : undefined,
                specialty: req.query.specialty,
                patientId: req.query.patientId,
                doctorId: req.query.doctorId,
                status: req.query.status,
            };
            const result = await clinicalSpecialtyService.getEncounters(hospitalId, query);
            res.status(200).json({
                success: true,
                data: result.encounters,
                pagination: {
                    total: result.total,
                    page: result.page,
                    totalPages: result.totalPages,
                },
            });
        }
        catch (error) {
            next(error);
        }
    }
    async getById(req, res, next) {
        try {
            const hospitalId = req.user?.hospitalId || req.query.hospitalId;
            const encounter = await clinicalSpecialtyService.getEncounterById(req.params.id, hospitalId);
            if (!encounter) {
                res.status(404).json({ success: false, message: 'Specialty encounter record not found.' });
                return;
            }
            res.status(200).json({ success: true, data: encounter });
        }
        catch (error) {
            next(error);
        }
    }
    async getStats(req, res, next) {
        try {
            const hospitalId = req.user?.hospitalId || req.query.hospitalId;
            if (!hospitalId) {
                res.status(400).json({ success: false, message: 'Hospital ID is required.' });
                return;
            }
            const stats = await clinicalSpecialtyService.getSpecialtyStats(hospitalId);
            res.status(200).json({ success: true, data: stats });
        }
        catch (error) {
            next(error);
        }
    }
}
export const clinicalSpecialtyController = new ClinicalSpecialtyController();
