import { Types } from 'mongoose';
import { ConnectionModel, IntegrationMessageModel } from './integration.model.js';
import {
  IConnectionDocument,
  IIntegrationMessageDocument,
} from './integration.types.js';

export class IntegrationService {
  public async createConnection(hospitalId: string, data: Partial<IConnectionDocument>): Promise<IConnectionDocument> {
    return ConnectionModel.create({ ...data, hospitalId: new Types.ObjectId(hospitalId) });
  }

  public async getConnections(hospitalId: string): Promise<IConnectionDocument[]> {
    return ConnectionModel.find({ hospitalId }).exec();
  }

  public async getMessages(hospitalId: string, limit: number = 50, skip: number = 0): Promise<IIntegrationMessageDocument[]> {
    return IntegrationMessageModel.find({ hospitalId })
      .populate('connectionId', 'name type status')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .exec();
  }

  public async logMessage(hospitalId: string, data: Partial<IIntegrationMessageDocument>): Promise<IIntegrationMessageDocument> {
    return IntegrationMessageModel.create({ ...data, hospitalId: new Types.ObjectId(hospitalId) });
  }
}

export const integrationService = new IntegrationService();