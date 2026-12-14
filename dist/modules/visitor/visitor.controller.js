import { visitorService } from './visitor.service.js';
export class VisitorController {
    static getHospitalId(req) {
        const user = req.user;
        return (user?.hospitalId ||
            user?.id ||
            user?._id ||
            req.body?.hospitalId ||
            req.query?.hospitalId ||
            '650000000000000000000001');
    }
    async issuePass(req, res, next) {
        try {
            const hospitalId = VisitorController.getHospitalId(req);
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
            const hospitalId = VisitorController.getHospitalId(req);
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
            const hospitalId = VisitorController.getHospitalId(req);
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
            const hospitalId = VisitorController.getHospitalId(req);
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
            const hospitalId = VisitorController.getHospitalId(req);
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
