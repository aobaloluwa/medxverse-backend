import { Types } from 'mongoose';
import { BiomedicalLogModel, MaintenanceWorkOrderModel, LaundryLogModel, WasteManifestModel, FleetVehicleModel, } from './supply-chain.model.js';
import { WorkOrderStatus, FleetStatus, } from './supply-chain.types.js';
export class SupplyChainService {
    // --- Biomedical ---
    async createBiomedicalLog(input) {
        const validMonths = input.validMonths || 6;
        const calibrationDate = new Date();
        const nextCalibrationDue = new Date(calibrationDate.getTime() + validMonths * 30 * 24 * 60 * 60 * 1000);
        return BiomedicalLogModel.create({
            ...input,
            technicianId: new Types.ObjectId(input.technicianId),
            calibrationDate,
            nextCalibrationDue,
        });
    }
    async getBiomedicalLogs(hospitalId) {
        return BiomedicalLogModel.find({ hospitalId })
            .populate('technicianId', 'firstName lastName role')
            .sort({ nextCalibrationDue: 1 })
            .limit(50)
            .exec();
    }
    // --- Work Orders ---
    async createWorkOrder(input) {
        return MaintenanceWorkOrderModel.create({
            ...input,
            requestedBy: new Types.ObjectId(input.requestedBy),
            status: WorkOrderStatus.OPEN,
        });
    }
    async getWorkOrders(hospitalId) {
        return MaintenanceWorkOrderModel.find({ hospitalId })
            .populate('requestedBy', 'firstName lastName role')
            .sort({ createdAt: -1 })
            .limit(50)
            .exec();
    }
    async updateWorkOrderStatus(id, hospitalId, status) {
        const update = { status };
        if (status === WorkOrderStatus.COMPLETED) {
            update.completedAt = new Date();
        }
        return MaintenanceWorkOrderModel.findOneAndUpdate({ _id: id, hospitalId }, { $set: update }, { new: true }).exec();
    }
    // --- Laundry ---
    async createLaundryLog(input) {
        return LaundryLogModel.create({
            ...input,
            handledBy: new Types.ObjectId(input.handledBy),
        });
    }
    async getLaundryLogs(hospitalId) {
        return LaundryLogModel.find({ hospitalId })
            .populate('handledBy', 'firstName lastName role')
            .sort({ createdAt: -1 })
            .limit(50)
            .exec();
    }
    // --- Waste Manifest ---
    async createWasteManifest(input) {
        return WasteManifestModel.create({
            ...input,
            loggedBy: new Types.ObjectId(input.loggedBy),
            disposedAt: new Date(),
        });
    }
    async getWasteManifests(hospitalId) {
        return WasteManifestModel.find({ hospitalId })
            .populate('loggedBy', 'firstName lastName role')
            .sort({ disposedAt: -1 })
            .limit(50)
            .exec();
    }
    // --- Fleet ---
    async createFleetVehicle(input) {
        return FleetVehicleModel.create({
            ...input,
            status: FleetStatus.AVAILABLE,
        });
    }
    async getFleetVehicles(hospitalId) {
        return FleetVehicleModel.find({ hospitalId }).sort({ createdAt: -1 }).limit(50).exec();
    }
    async updateFleetStatus(id, hospitalId, status, driverName) {
        const update = { status };
        if (driverName !== undefined)
            update.driverName = driverName;
        return FleetVehicleModel.findOneAndUpdate({ _id: id, hospitalId }, { $set: update }, { new: true }).exec();
    }
    // --- Summary Stats ---
    async getSupplyChainStats(hospitalId) {
        const [openWorkOrdersCount, dueCalibrationsCount, activeFleetCount, wasteAgg] = await Promise.all([
            MaintenanceWorkOrderModel.countDocuments({ hospitalId, status: { $ne: WorkOrderStatus.COMPLETED } }),
            BiomedicalLogModel.countDocuments({ hospitalId, nextCalibrationDue: { $gte: new Date() } }),
            FleetVehicleModel.countDocuments({ hospitalId, status: FleetStatus.AVAILABLE }),
            WasteManifestModel.aggregate([
                { $match: { hospitalId: new Types.ObjectId(hospitalId) } },
                { $group: { _id: null, totalWeight: { $sum: '$weightKg' } } },
            ]),
        ]);
        return {
            openWorkOrdersCount,
            dueCalibrationsCount,
            activeFleetCount,
            totalWasteWeightKg: wasteAgg[0]?.totalWeight || 0,
        };
    }
}
export const supplyChainService = new SupplyChainService();
