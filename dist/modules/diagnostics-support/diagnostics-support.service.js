import { Types } from 'mongoose';
import { PathologyReportModel, CardiacDiagnosticReportModel, CssdBatchLogModel, InfectionControlLogModel, MortuaryRecordModel, } from './diagnostics-support.model.js';
import { PathologyStatus, MortuaryStatus, } from './diagnostics-support.types.js';
export class DiagnosticsSupportService {
    // --- Pathology ---
    async createPathology(input) {
        return PathologyReportModel.create({
            ...input,
            receivedAt: new Date(),
            status: PathologyStatus.SPECIMEN_RECEIVED,
        });
    }
    async getPathologyReports(hospitalId) {
        return PathologyReportModel.find({ hospitalId })
            .populate('patientId', 'firstName lastName mrn dateOfBirth gender')
            .populate('pathologistId', 'firstName lastName role')
            .sort({ createdAt: -1 })
            .limit(50)
            .exec();
    }
    // --- Cardiac ---
    async createCardiacReport(input) {
        return CardiacDiagnosticReportModel.create({
            ...input,
            recordedAt: new Date(),
        });
    }
    async getCardiacReports(hospitalId) {
        return CardiacDiagnosticReportModel.find({ hospitalId })
            .populate('patientId', 'firstName lastName mrn dateOfBirth gender')
            .populate('cardiologistId', 'firstName lastName role')
            .sort({ recordedAt: -1 })
            .limit(50)
            .exec();
    }
    // --- CSSD ---
    async createCssdBatch(input) {
        const validDays = input.validDays || 30;
        const sterilizedAt = new Date();
        const expiresAt = new Date(sterilizedAt.getTime() + validDays * 24 * 60 * 60 * 1000);
        return CssdBatchLogModel.create({
            ...input,
            operatorId: new Types.ObjectId(input.operatorId),
            sterilizedAt,
            expiresAt,
        });
    }
    async getCssdBatches(hospitalId) {
        return CssdBatchLogModel.find({ hospitalId })
            .populate('operatorId', 'firstName lastName role')
            .sort({ sterilizedAt: -1 })
            .limit(50)
            .exec();
    }
    // --- IPC ---
    async createIpcLog(input) {
        return InfectionControlLogModel.create({
            ...input,
            auditedBy: new Types.ObjectId(input.auditedBy),
            auditedAt: new Date(),
        });
    }
    async getIpcLogs(hospitalId) {
        return InfectionControlLogModel.find({ hospitalId })
            .populate('patientId', 'firstName lastName mrn wardId bedNumber')
            .populate('auditedBy', 'firstName lastName role')
            .sort({ auditedAt: -1 })
            .limit(50)
            .exec();
    }
    // --- Mortuary ---
    generateBodyTagCode() {
        const chars = '0123456789';
        let code = 'MOR-';
        for (let i = 0; i < 5; i++) {
            code += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        return code;
    }
    async createMortuaryRecord(input) {
        const bodyTagCode = this.generateBodyTagCode();
        return MortuaryRecordModel.create({
            ...input,
            bodyTagCode,
            status: MortuaryStatus.ADMITTED,
            receivedBy: new Types.ObjectId(input.receivedBy),
        });
    }
    async getMortuaryRecords(hospitalId) {
        return MortuaryRecordModel.find({ hospitalId })
            .populate('patientId', 'firstName lastName mrn')
            .populate('receivedBy', 'firstName lastName role')
            .sort({ dateOfDeath: -1 })
            .limit(50)
            .exec();
    }
    async releaseMortuaryBody(recordId, hospitalId, releasedTo) {
        return MortuaryRecordModel.findOneAndUpdate({ _id: recordId, hospitalId }, {
            $set: {
                status: MortuaryStatus.RELEASED,
                releasedAt: new Date(),
                releasedTo,
            },
        }, { new: true }).exec();
    }
    // --- Stats Aggregator ---
    async getDiagnosticsStats(hospitalId) {
        const [pathologyPendingCount, cardiacReportsCount, cssdActiveBatchesCount, mortuaryOccupiedCount] = await Promise.all([
            PathologyReportModel.countDocuments({ hospitalId, status: { $ne: PathologyStatus.REPORTED } }),
            CardiacDiagnosticReportModel.countDocuments({ hospitalId }),
            CssdBatchLogModel.countDocuments({ hospitalId, expiresAt: { $gte: new Date() } }),
            MortuaryRecordModel.countDocuments({ hospitalId, status: { $ne: MortuaryStatus.RELEASED } }),
        ]);
        return {
            pathologyPendingCount,
            cardiacReportsCount,
            cssdActiveBatchesCount,
            mortuaryOccupiedCount,
        };
    }
}
export const diagnosticsSupportService = new DiagnosticsSupportService();
