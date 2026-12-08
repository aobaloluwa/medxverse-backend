import { PhysioSession, IPhysioSession } from './physiotherapy.model.js';

export class PhysioService {
  static async createSession(data: Partial<IPhysioSession>) {
    return await PhysioSession.create(data);
  }

  static async getSessions(hospitalId: string, filter: Record<string, any> = {}) {
    return await PhysioSession.find({ hospitalId, ...filter })
      .populate('patientId', 'firstName lastName mrn')
      .populate('therapistId', 'firstName lastName role')
      .sort({ createdAt: -1 });
  }

  static async updateSession(id: string, updates: Partial<IPhysioSession>) {
    return await PhysioSession.findByIdAndUpdate(id, updates, { new: true });
  }
}
