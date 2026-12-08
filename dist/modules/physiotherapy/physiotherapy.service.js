import { PhysioSession } from './physiotherapy.model.js';
export class PhysioService {
    static async createSession(data) {
        return await PhysioSession.create(data);
    }
    static async getSessions(hospitalId, filter = {}) {
        return await PhysioSession.find({ hospitalId, ...filter })
            .populate('patientId', 'firstName lastName mrn')
            .populate('therapistId', 'firstName lastName role')
            .sort({ createdAt: -1 });
    }
    static async updateSession(id, updates) {
        return await PhysioSession.findByIdAndUpdate(id, updates, { new: true });
    }
}
