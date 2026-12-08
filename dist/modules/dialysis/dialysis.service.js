import { DialysisSession } from './dialysis.model.js';
export class DialysisService {
    static async createSession(data) {
        return await DialysisSession.create(data);
    }
    static async getSessions(hospitalId, filter = {}) {
        return await DialysisSession.find({ hospitalId, ...filter })
            .populate('patientId', 'firstName lastName mrn gender dob')
            .sort({ createdAt: -1 });
    }
    static async updateSession(id, updates) {
        return await DialysisSession.findByIdAndUpdate(id, updates, { new: true });
    }
}
