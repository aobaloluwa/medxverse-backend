import { supplyChainService } from './supply-chain.service.js';
export class SupplyChainController {
    // Biomedical
    async createBiomedical(req, res, next) {
        try {
            const hospitalId = req.user?.hospitalId || req.body.hospitalId;
            const technicianId = req.user?.userId || req.body.technicianId || '650000000000000000000001';
            const log = await supplyChainService.createBiomedicalLog({ ...req.body, hospitalId, technicianId });
            res.status(201).json({ success: true, message: 'Biomedical calibration log created.', data: log });
        }
        catch (error) {
            next(error);
        }
    }
    async getBiomedical(req, res, next) {
        try {
            const hospitalId = req.user?.hospitalId || req.query.hospitalId;
            const logs = await supplyChainService.getBiomedicalLogs(hospitalId);
            res.status(200).json({ success: true, data: logs });
        }
        catch (error) {
            next(error);
        }
    }
    // Work Orders
    async createWorkOrder(req, res, next) {
        try {
            const hospitalId = req.user?.hospitalId || req.body.hospitalId;
            const requestedBy = req.user?.userId || req.body.requestedBy || '650000000000000000000001';
            const order = await supplyChainService.createWorkOrder({ ...req.body, hospitalId, requestedBy });
            res.status(201).json({ success: true, message: 'Work order created.', data: order });
        }
        catch (error) {
            next(error);
        }
    }
    async getWorkOrders(req, res, next) {
        try {
            const hospitalId = req.user?.hospitalId || req.query.hospitalId;
            const orders = await supplyChainService.getWorkOrders(hospitalId);
            res.status(200).json({ success: true, data: orders });
        }
        catch (error) {
            next(error);
        }
    }
    async updateWorkOrder(req, res, next) {
        try {
            const hospitalId = req.user?.hospitalId || req.body.hospitalId;
            const { status } = req.body;
            const updated = await supplyChainService.updateWorkOrderStatus(req.params.id, hospitalId, status);
            res.status(200).json({ success: true, message: 'Work order status updated.', data: updated });
        }
        catch (error) {
            next(error);
        }
    }
    // Laundry
    async createLaundry(req, res, next) {
        try {
            const hospitalId = req.user?.hospitalId || req.body.hospitalId;
            const handledBy = req.user?.userId || req.body.handledBy || '650000000000000000000001';
            const log = await supplyChainService.createLaundryLog({ ...req.body, hospitalId, handledBy });
            res.status(201).json({ success: true, message: 'Laundry wash batch recorded.', data: log });
        }
        catch (error) {
            next(error);
        }
    }
    async getLaundry(req, res, next) {
        try {
            const hospitalId = req.user?.hospitalId || req.query.hospitalId;
            const logs = await supplyChainService.getLaundryLogs(hospitalId);
            res.status(200).json({ success: true, data: logs });
        }
        catch (error) {
            next(error);
        }
    }
    // Waste
    async createWaste(req, res, next) {
        try {
            const hospitalId = req.user?.hospitalId || req.body.hospitalId;
            const loggedBy = req.user?.userId || req.body.loggedBy || '650000000000000000000001';
            const manifest = await supplyChainService.createWasteManifest({ ...req.body, hospitalId, loggedBy });
            res.status(201).json({ success: true, message: 'Biohazard waste manifest logged.', data: manifest });
        }
        catch (error) {
            next(error);
        }
    }
    async getWaste(req, res, next) {
        try {
            const hospitalId = req.user?.hospitalId || req.query.hospitalId;
            const manifests = await supplyChainService.getWasteManifests(hospitalId);
            res.status(200).json({ success: true, data: manifests });
        }
        catch (error) {
            next(error);
        }
    }
    // Fleet
    async createFleet(req, res, next) {
        try {
            const hospitalId = req.user?.hospitalId || req.body.hospitalId;
            const vehicle = await supplyChainService.createFleetVehicle({ ...req.body, hospitalId });
            res.status(201).json({ success: true, message: 'Fleet vehicle registered.', data: vehicle });
        }
        catch (error) {
            next(error);
        }
    }
    async getFleet(req, res, next) {
        try {
            const hospitalId = req.user?.hospitalId || req.query.hospitalId;
            const vehicles = await supplyChainService.getFleetVehicles(hospitalId);
            res.status(200).json({ success: true, data: vehicles });
        }
        catch (error) {
            next(error);
        }
    }
    async updateFleet(req, res, next) {
        try {
            const hospitalId = req.user?.hospitalId || req.body.hospitalId;
            const { status, driverName } = req.body;
            const updated = await supplyChainService.updateFleetStatus(req.params.id, hospitalId, status, driverName);
            res.status(200).json({ success: true, message: 'Fleet vehicle status updated.', data: updated });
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
            const stats = await supplyChainService.getSupplyChainStats(hospitalId);
            res.status(200).json({ success: true, data: stats });
        }
        catch (error) {
            next(error);
        }
    }
}
export const supplyChainController = new SupplyChainController();
