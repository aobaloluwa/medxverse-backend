import { CssdBatch } from './cssd.model.js';
export class CssdService {
    static async createBatch(data) {
        return await CssdBatch.create(data);
    }
    static async getBatches(hospitalId, filter = {}) {
        return await CssdBatch.find({ hospitalId, ...filter }).sort({ createdAt: -1 });
    }
    static async updateBatch(id, updates) {
        return await CssdBatch.findByIdAndUpdate(id, updates, { new: true });
    }
}
