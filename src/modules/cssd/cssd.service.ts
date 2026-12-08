import { CssdBatch, ICssdBatch } from './cssd.model.js';

export class CssdService {
  static async createBatch(data: Partial<ICssdBatch>) {
    return await CssdBatch.create(data);
  }

  static async getBatches(hospitalId: string, filter: Record<string, any> = {}) {
    return await CssdBatch.find({ hospitalId, ...filter }).sort({ createdAt: -1 });
  }

  static async updateBatch(id: string, updates: Partial<ICssdBatch>) {
    return await CssdBatch.findByIdAndUpdate(id, updates, { new: true });
  }
}
