import { integrationService } from './integration.service.js';
export class IntegrationController {
    async createConnection(req, res, next) {
        try {
            const authReq = req;
            const hospitalId = authReq.user.hospitalId;
            const connection = await integrationService.createConnection(hospitalId, req.body);
            res.status(201).json({ success: true, data: connection });
        }
        catch (error) {
            next(error);
        }
    }
    async getConnections(req, res, next) {
        try {
            const authReq = req;
            const hospitalId = authReq.user.hospitalId;
            const connections = await integrationService.getConnections(hospitalId);
            res.status(200).json({ success: true, data: connections });
        }
        catch (error) {
            next(error);
        }
    }
    async getMessages(req, res, next) {
        try {
            const authReq = req;
            const hospitalId = authReq.user.hospitalId;
            const page = req.query.page ? parseInt(req.query.page, 10) : 1;
            const limit = req.query.limit ? parseInt(req.query.limit, 10) : 50;
            const skip = (page - 1) * limit;
            const messages = await integrationService.getMessages(hospitalId, limit, skip);
            res.status(200).json({ success: true, data: messages });
        }
        catch (error) {
            next(error);
        }
    }
}
export const integrationController = new IntegrationController();
