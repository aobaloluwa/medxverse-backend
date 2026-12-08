import { DialysisSession, IDialysisSession } from './dialysis.model.js';

export class DialysisService {
  static async createSession(data: Partial<IDialysisSession>) {
    return await DialysisSession.create(data);
  }

  static async getSessions(hospitalId: string, filter: Record<string, any> = {}) {
    return await DialysisSession.find({ hospitalId, ...filter })
      .populate('patientId', 'firstName lastName mrn gender dob')
      .sort({ createdAt: -1 });
  }

  static async updateSession(id: string, updates: Partial<IDialysisSession>) {
    return await DialysisSession.findByIdAndUpdate(id, updates, { new: true });
  }
}
