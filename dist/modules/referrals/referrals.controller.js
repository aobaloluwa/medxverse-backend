import { referralsService } from './referrals.service.js';
export class ReferralsController {
    async create(req, res, next) {
        try {
            const hospitalId = req.user?.hospitalId || req.body.hospitalId;
            if (!hospitalId) {
                res.status(400).json({ success: false, message: 'Hospital ID is required.' });
                return;
            }
            const referral = await referralsService.createReferral({
                ...req.body,
                hospitalId,
                createdBy: req.user?.userId,
            });
            res.status(201).json({
                success: true,
                message: 'Referral created successfully.',
                data: referral,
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
                type: req.query.type,
                status: req.query.status,
                urgency: req.query.urgency,
                patientId: req.query.patientId,
            };
            const result = await referralsService.getReferrals(hospitalId, query);
            res.status(200).json({
                success: true,
                data: result.referrals,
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
            const referral = await referralsService.getReferralById(req.params.id, hospitalId);
            if (!referral) {
                res.status(404).json({ success: false, message: 'Referral not found.' });
                return;
            }
            res.status(200).json({ success: true, data: referral });
        }
        catch (error) {
            next(error);
        }
    }
    async updateStatus(req, res, next) {
        try {
            const hospitalId = req.user?.hospitalId || req.body.hospitalId;
            const { status, notes } = req.body;
            if (!status) {
                res.status(400).json({ success: false, message: 'Status is required.' });
                return;
            }
            const updated = await referralsService.updateReferralStatus(req.params.id, hospitalId, { status, notes });
            if (!updated) {
                res.status(404).json({ success: false, message: 'Referral not found.' });
                return;
            }
            res.status(200).json({
                success: true,
                message: 'Referral status updated successfully.',
                data: updated,
            });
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
            const stats = await referralsService.getReferralStats(hospitalId);
            res.status(200).json({ success: true, data: stats });
        }
        catch (error) {
            next(error);
        }
    }
}
export const referralsController = new ReferralsController();
