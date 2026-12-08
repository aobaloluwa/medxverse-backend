import { visitorService } from './visitor.service.js';
export class VisitorController {
    async issuePass(req, res, next) {
        try {
            const hospitalId = req.user?.hospitalId || req.body.hospitalId;
            if (!hospitalId) {
                res.status(400).json({ success: false, message: 'Hospital ID is required.' });
                return;
            }
            const pass = await visitorService.issuePass({
                ...req.body,
                hospitalId,
                issuedBy: req.user?.userId,
            });
            res.status(201).json({
                success: true,
                message: 'Visitor pass issued successfully.',
                data: pass,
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
                status: req.query.status,
                patientId: req.query.patientId,
                wardId: req.query.wardId,
                passCode: req.query.passCode,
            };
            const result = await visitorService.getPasses(hospitalId, query);
            res.status(200).json({
                success: true,
                data: result.passes,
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
    async checkIn(req, res, next) {
        try {
            const hospitalId = req.user?.hospitalId || req.body.hospitalId;
            const pass = await visitorService.checkInVisitor(req.params.id, hospitalId);
            res.status(200).json({
                success: true,
                message: 'Visitor checked in successfully.',
                data: pass,
            });
        }
        catch (error) {
            next(error);
        }
    }
    async checkOut(req, res, next) {
        try {
            const hospitalId = req.user?.hospitalId || req.body.hospitalId;
            const pass = await visitorService.checkOutVisitor(req.params.id, hospitalId);
            res.status(200).json({
                success: true,
                message: 'Visitor checked out successfully.',
                data: pass,
            });
        }
        catch (error) {
            next(error);
        }
    }
    async revoke(req, res, next) {
        try {
            const hospitalId = req.user?.hospitalId || req.body.hospitalId;
            const pass = await visitorService.revokePass(req.params.id, hospitalId);
            res.status(200).json({
                success: true,
                message: 'Visitor pass revoked successfully.',
                data: pass,
            });
        }
        catch (error) {
            next(error);
        }
    }
}
export const visitorController = new VisitorController();
