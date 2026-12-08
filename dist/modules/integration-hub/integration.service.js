import { Types } from 'mongoose';
import { ConnectionModel, IntegrationMessageModel } from './integration.model.js';
export class IntegrationService {
    async createConnection(hospitalId, data) {
        return ConnectionModel.create({ ...data, hospitalId: new Types.ObjectId(hospitalId) });
    }
    async getConnections(hospitalId) {
        return ConnectionModel.find({ hospitalId }).exec();
    }
    async getMessages(hospitalId, limit = 50, skip = 0) {
        return IntegrationMessageModel.find({ hospitalId })
            .populate('connectionId', 'name type status')
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit)
            .exec();
    }
    async logMessage(hospitalId, data) {
        return IntegrationMessageModel.create({ ...data, hospitalId: new Types.ObjectId(hospitalId) });
    }
}
export const integrationService = new IntegrationService();
