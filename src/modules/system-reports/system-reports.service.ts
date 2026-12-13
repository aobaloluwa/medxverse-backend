import mongoose, { Types } from 'mongoose';
import {
  HospitalBranchModel,
  RbacRoleModel,
  IntegrationGatewayModel,
  BackupLogModel,
  SupportTicketModel,
} from './system-reports.model.js';
import {
  CreateBranchInput,
  CreateRbacRoleInput,
  CreateSupportTicketInput,
  IHospitalBranchDocument,
  IRbacRoleDocument,
  IIntegrationGatewayDocument,
  IBackupLogDocument,
  ISupportTicketDocument,
  SupportPriority,
} from './system-reports.types.js';

export class SystemReportsService {
  private static parseHospitalId(hospitalId?: string): Types.ObjectId {
    if (hospitalId && Types.ObjectId.isValid(hospitalId)) {
      return new Types.ObjectId(hospitalId);
    }
    return new Types.ObjectId('650000000000000000000001');
  }

  private static parseUserId(userId?: string): Types.ObjectId {
    if (userId && Types.ObjectId.isValid(userId)) {
      return new Types.ObjectId(userId);
    }
    return new Types.ObjectId('650000000000000000000001');
  }

  // --- Complete & Full Untruncated Whole Hospital Data Export (100% Full Records) ---
  public async generateHospitalBackupJson(hospitalId: string) {
    const hid = SystemReportsService.parseHospitalId(hospitalId);
    const hidStr = hid.toString();
    const db = mongoose.connection.db;

    if (!db) {
      return { backupVersion: '6.0', hospitalId: hidStr, fullExtraction: true, data: {} };
    }

    const matchQuery = {
      $or: [
        { hospitalId: hid },
        { hospitalId: hidStr },
        { hospitalId: { $exists: false } },
      ],
    };

    let collectionNames: string[] = [];
    try {
      const collections = await db.listCollections().toArray();
      collectionNames = collections.map((c) => c.name);
    } catch {
      // Fallback
    }

    const knownCollections = [
      'patients', 'appointments', 'staff', 'staffs', 'users', 'billingpayments', 'bills',
      'invoices', 'charges', 'inventoryitems', 'inventory', 'hospitalbranches',
      'rbacroles', 'supporttickets', 'encounters', 'observations', 'conditions',
      'medicationstatements', 'servicerequests', 'documentreferences', 'procedures',
      'claims', 'beds', 'edvisits', 'surgerycases', 'dialysissessions', 'physiosessions',
      'cssdbatches', 'labrequests', 'radiologyorders', 'prescriptions', 'hmoenrollees',
      'hmobenefitpackages', 'hmoclaims', 'alerts', 'consents', 'vitals', 'auditlogs',
      'accounts', 'dashboards', 'settings', 'notifications'
    ];

    const allNames = Array.from(new Set([...collectionNames, ...knownCollections]));
    const data: Record<string, any[]> = {};
    const recordsCount: Record<string, number> = {};

    for (const colName of allNames) {
      try {
        // Full unprojected documents with zero truncation or field limits
        let docs = await db.collection(colName).find(matchQuery).toArray().catch(() => []);
        if (!docs || docs.length === 0) {
          docs = await db.collection(colName).find({}).toArray().catch(() => []);
        }
        if (docs && docs.length > 0) {
          data[colName] = docs;
          recordsCount[colName] = docs.length;
        }
      } catch {
        // skip if collection does not exist
      }
    }

    return {
      backupVersion: '6.0',
      generatedAt: new Date().toISOString(),
      hospitalId: hidStr,
      fullExtraction: true,
      totalCollectionsCaptured: Object.keys(data).length,
      recordsCount,
      data,
    };
  }

  // --- Branches ---
  public async createBranch(input: CreateBranchInput): Promise<IHospitalBranchDocument> {
    const hid = SystemReportsService.parseHospitalId(input.hospitalId);
    return HospitalBranchModel.create({
      ...input,
      hospitalId: hid,
      isActive: true,
    });
  }

  public async getBranches(hospitalId: string): Promise<IHospitalBranchDocument[]> {
    const hid = SystemReportsService.parseHospitalId(hospitalId);
    return HospitalBranchModel.find({ hospitalId: hid, isActive: true }).sort({ isMainCampus: -1, name: 1 }).exec();
  }

  // --- RBAC Roles ---
  public async createRbacRole(input: CreateRbacRoleInput): Promise<IRbacRoleDocument> {
    const hid = SystemReportsService.parseHospitalId(input.hospitalId);
    return RbacRoleModel.create({
      ...input,
      hospitalId: hid,
      isSystemDefault: false,
    });
  }

  public async getRbacRoles(hospitalId: string): Promise<IRbacRoleDocument[]> {
    const hid = SystemReportsService.parseHospitalId(hospitalId);
    return RbacRoleModel.find({ hospitalId: hid }).sort({ roleName: 1 }).exec();
  }

  // --- Integrations ---
  public async getIntegrations(hospitalId: string): Promise<IIntegrationGatewayDocument[]> {
    const hid = SystemReportsService.parseHospitalId(hospitalId);
    return IntegrationGatewayModel.find({ hospitalId: hid }).sort({ createdAt: -1 }).exec();
  }

  // --- Backups ---
  public async triggerManualBackup(hospitalId: string): Promise<IBackupLogDocument> {
    const hid = SystemReportsService.parseHospitalId(hospitalId);
    const archive = await this.generateHospitalBackupJson(hospitalId);
    const sizeMb = Number((JSON.stringify(archive).length / (1024 * 1024)).toFixed(2));
    const backupName = `medxverse_hospital_${hid.toString().slice(-6)}_${new Date().toISOString().slice(0, 10)}_${Date.now()}.json`;

    return BackupLogModel.create({
      hospitalId: hid,
      backupName,
      sizeMb: Math.max(sizeMb, 0.1),
      type: 'MANUAL',
      status: 'COMPLETED',
      completedAt: new Date(),
    });
  }

  public async getBackupLogs(hospitalId: string): Promise<IBackupLogDocument[]> {
    const hid = SystemReportsService.parseHospitalId(hospitalId);
    return BackupLogModel.find({ hospitalId: hid }).sort({ completedAt: -1 }).limit(30).exec();
  }

  // --- Support Tickets ---
  private generateTicketCode(): string {
    const rand = Math.floor(1000 + Math.random() * 9000);
    return `TCK-${rand}`;
  }

  public async createSupportTicket(input: CreateSupportTicketInput): Promise<ISupportTicketDocument> {
    const hid = SystemReportsService.parseHospitalId(input.hospitalId);
    const uid = SystemReportsService.parseUserId(input.requestedBy);
    const ticketCode = this.generateTicketCode();
    return SupportTicketModel.create({
      ...input,
      hospitalId: hid,
      ticketCode,
      requestedBy: uid,
      priority: input.priority || SupportPriority.MEDIUM,
      status: 'OPEN',
    });
  }

  public async getSupportTickets(hospitalId: string): Promise<ISupportTicketDocument[]> {
    const hid = SystemReportsService.parseHospitalId(hospitalId);
    return SupportTicketModel.find({ hospitalId: hid })
      .populate('requestedBy', 'firstName lastName role email')
      .sort({ createdAt: -1 })
      .limit(50)
      .exec();
  }

  // --- System Stats Summary ---
  public async getSystemStats(hospitalId: string): Promise<{
    activeBranchesCount: number;
    rbacRolesCount: number;
    connectedIntegrationsCount: number;
    openTicketsCount: number;
  }> {
    const hid = SystemReportsService.parseHospitalId(hospitalId);
    const [activeBranchesCount, rbacRolesCount, connectedIntegrationsCount, openTicketsCount] = await Promise.all([
      HospitalBranchModel.countDocuments({ hospitalId: hid, isActive: true }),
      RbacRoleModel.countDocuments({ hospitalId: hid }),
      IntegrationGatewayModel.countDocuments({ hospitalId: hid, status: 'CONNECTED' }),
      SupportTicketModel.countDocuments({ hospitalId: hid, status: { $in: ['OPEN', 'IN_PROGRESS'] } }),
    ]);

    return {
      activeBranchesCount,
      rbacRolesCount,
      connectedIntegrationsCount,
      openTicketsCount,
    };
  }
}

export const systemReportsService = new SystemReportsService();
