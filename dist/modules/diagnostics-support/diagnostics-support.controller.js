import { diagnosticsSupportService } from './diagnostics-support.service.js';
import cloudinary from '../../config/cloudinary.js';
export class DiagnosticsSupportController {
    // Upload Image to Cloudinary
    async uploadImage(req, res, next) {
        try {
            const hospitalId = req.user?.hospitalId || req.body.hospitalId || '650000000000000000000001';
            const file = req.file;
            if (!file) {
                res.status(400).json({ success: false, message: 'No file uploaded.' });
                return;
            }
            if (!process.env.CLOUDINARY_CLOUD_NAME || !process.env.CLOUDINARY_API_KEY || !process.env.CLOUDINARY_API_SECRET) {
                res.status(503).json({ success: false, message: 'Cloudinary file storage is not configured.' });
                return;
            }
            const isImage = file.mimetype.toLowerCase().startsWith('image/');
            const uploaded = await new Promise((resolve, reject) => {
                const stream = cloudinary.uploader.upload_stream({
                    folder: `medxverse/diagnostics/${hospitalId}`,
                    resource_type: isImage ? 'image' : 'raw',
                    use_filename: false,
                    unique_filename: true,
                    overwrite: false,
                    tags: ['medxverse', 'diagnostics-image'],
                }, (error, result) => {
                    if (error || !result)
                        reject(error || new Error('Cloudinary upload failed.'));
                    else
                        resolve(result);
                });
                stream.end(file.buffer);
            });
            res.status(201).json({
                success: true,
                data: {
                    url: uploaded.secure_url,
                    name: file.originalname,
                    publicId: uploaded.public_id,
                },
            });
        }
        catch (error) {
            next(error);
        }
    }
    // Pathology
    async createPathology(req, res, next) {
        try {
            const hospitalId = req.user?.hospitalId || req.body.hospitalId;
            if (!hospitalId) {
                res.status(400).json({ success: false, message: 'Hospital ID is required.' });
                return;
            }
            const report = await diagnosticsSupportService.createPathology({ ...req.body, hospitalId });
            res.status(201).json({ success: true, message: 'Pathology specimen logged.', data: report });
        }
        catch (error) {
            next(error);
        }
    }
    async getPathology(req, res, next) {
        try {
            const hospitalId = req.user?.hospitalId || req.query.hospitalId;
            const reports = await diagnosticsSupportService.getPathologyReports(hospitalId);
            res.status(200).json({ success: true, data: reports });
        }
        catch (error) {
            next(error);
        }
    }
    // Cardiac
    async createCardiac(req, res, next) {
        try {
            const hospitalId = req.user?.hospitalId || req.body.hospitalId;
            const report = await diagnosticsSupportService.createCardiacReport({ ...req.body, hospitalId });
            res.status(201).json({ success: true, message: 'Cardiac diagnostic report saved.', data: report });
        }
        catch (error) {
            next(error);
        }
    }
    async getCardiac(req, res, next) {
        try {
            const hospitalId = req.user?.hospitalId || req.query.hospitalId;
            const reports = await diagnosticsSupportService.getCardiacReports(hospitalId);
            res.status(200).json({ success: true, data: reports });
        }
        catch (error) {
            next(error);
        }
    }
    // CSSD
    async createCssd(req, res, next) {
        try {
            const hospitalId = req.user?.hospitalId || req.body.hospitalId;
            const operatorId = req.user?.userId || req.body.operatorId || '650000000000000000000001';
            const batch = await diagnosticsSupportService.createCssdBatch({ ...req.body, hospitalId, operatorId });
            res.status(201).json({ success: true, message: 'CSSD Sterilization batch logged.', data: batch });
        }
        catch (error) {
            next(error);
        }
    }
    async getCssd(req, res, next) {
        try {
            const hospitalId = req.user?.hospitalId || req.query.hospitalId;
            const batches = await diagnosticsSupportService.getCssdBatches(hospitalId);
            res.status(200).json({ success: true, data: batches });
        }
        catch (error) {
            next(error);
        }
    }
    // IPC
    async createIpc(req, res, next) {
        try {
            const hospitalId = req.user?.hospitalId || req.body.hospitalId;
            const auditedBy = req.user?.userId || req.body.auditedBy || '650000000000000000000001';
            const log = await diagnosticsSupportService.createIpcLog({ ...req.body, hospitalId, auditedBy });
            res.status(201).json({ success: true, message: 'IPC Surveillance entry logged.', data: log });
        }
        catch (error) {
            next(error);
        }
    }
    async getIpc(req, res, next) {
        try {
            const hospitalId = req.user?.hospitalId || req.query.hospitalId;
            const logs = await diagnosticsSupportService.getIpcLogs(hospitalId);
            res.status(200).json({ success: true, data: logs });
        }
        catch (error) {
            next(error);
        }
    }
    // Mortuary
    async createMortuary(req, res, next) {
        try {
            const hospitalId = req.user?.hospitalId || req.body.hospitalId;
            const receivedBy = req.user?.userId || req.body.receivedBy || '650000000000000000000001';
            const record = await diagnosticsSupportService.createMortuaryRecord({ ...req.body, hospitalId, receivedBy });
            res.status(201).json({ success: true, message: 'Mortuary record created.', data: record });
        }
        catch (error) {
            next(error);
        }
    }
    async getMortuary(req, res, next) {
        try {
            const hospitalId = req.user?.hospitalId || req.query.hospitalId;
            const records = await diagnosticsSupportService.getMortuaryRecords(hospitalId);
            res.status(200).json({ success: true, data: records });
        }
        catch (error) {
            next(error);
        }
    }
    async releaseMortuaryBody(req, res, next) {
        try {
            const hospitalId = req.user?.hospitalId || req.body.hospitalId;
            const { releasedTo } = req.body;
            const updated = await diagnosticsSupportService.releaseMortuaryBody(req.params.id, hospitalId, releasedTo || 'Next-of-Kin');
            res.status(200).json({ success: true, message: 'Mortuary body release cleared.', data: updated });
        }
        catch (error) {
            next(error);
        }
    }
    // Stats
    async getStats(req, res, next) {
        try {
            const hospitalId = req.user?.hospitalId || req.query.hospitalId;
            if (!hospitalId) {
                res.status(400).json({ success: false, message: 'Hospital ID is required.' });
                return;
            }
            const stats = await diagnosticsSupportService.getDiagnosticsStats(hospitalId);
            res.status(200).json({ success: true, data: stats });
        }
        catch (error) {
            next(error);
        }
    }
}
export const diagnosticsSupportController = new DiagnosticsSupportController();
