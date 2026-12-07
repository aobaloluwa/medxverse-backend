import { Schema, model } from 'mongoose';
import {
  IBranchDocument,
  IRoleDocument,
  IAuditEventDocument,
  IDeviceSessionDocument,
  AuditAction,
  ISystemSettingDocument,
  IFormTemplateDocument,
} from './administration.types.js';

const BranchSchema = new Schema<IBranchDocument>(
  {
    hospitalId: { type: Schema.Types.ObjectId, ref: 'Account', required: true, index: true },
    name: { type: String, required: true, trim: true },
    code: { type: String, required: true, trim: true, uppercase: true },
    address: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    isActive: { type: Boolean, default: true, index: true },
  },
  { timestamps: true }
);

BranchSchema.index({ hospitalId: 1, code: 1 }, { unique: true });

export const BranchModel = model<IBranchDocument>('Branch', BranchSchema);

const RoleSchema = new Schema<IRoleDocument>(
  {
    hospitalId: { type: Schema.Types.ObjectId, ref: 'Account', required: true, index: true },
    name: { type: String, required: true, trim: true },
    description: { type: String, trim: true },
    permissions: [{ type: String, trim: true }],
    isSystemDefault: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export const RoleModel = model<IRoleDocument>('Role', RoleSchema);

const AuditEventSchema = new Schema<IAuditEventDocument>(
  {
    hospitalId: { type: Schema.Types.ObjectId, ref: 'Account', required: true, index: true },
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    action: { type: String, enum: Object.values(AuditAction), required: true, index: true },
    resource: { type: String, required: true, index: true },
    resourceId: { type: String },
    ipAddress: { type: String },
    userAgent: { type: String },
    payload: { type: Schema.Types.Mixed },
    timestamp: { type: Date, default: Date.now, index: true },
  },
  { timestamps: false }
);

export const AuditEventModel = model<IAuditEventDocument>('AuditEvent', AuditEventSchema);

const DeviceSessionSchema = new Schema<IDeviceSessionDocument>(
  {
    hospitalId: { type: Schema.Types.ObjectId, ref: 'Account', required: true, index: true },
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    deviceId: { type: String, required: true, index: true },
    deviceType: { type: String },
    ipAddress: { type: String },
    lastActiveAt: { type: Date, default: Date.now },
    isRevoked: { type: Boolean, default: false, index: true },
  },
  { timestamps: true }
);

export const DeviceSessionModel = model<IDeviceSessionDocument>(
  'DeviceSession',
  DeviceSessionSchema
);

const SystemSettingSchema = new Schema<ISystemSettingDocument>(
  {
    hospitalId: { type: Schema.Types.ObjectId, ref: 'Account', required: true, index: true },
    key: { type: String, required: true, trim: true },
    valueJson: { type: Schema.Types.Mixed, required: true },
    scope: { type: String, required: true, default: 'global' },
    updatedBy: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  },
  { timestamps: true }
);

SystemSettingSchema.index({ hospitalId: 1, key: 1 }, { unique: true });

export const SystemSettingModel = model<ISystemSettingDocument>('SystemSetting', SystemSettingSchema);

const FormTemplateSchema = new Schema<IFormTemplateDocument>(
  {
    hospitalId: { type: Schema.Types.ObjectId, ref: 'Account', required: true, index: true },
    name: { type: String, required: true, trim: true },
    module: { type: String, required: true, trim: true },
    version: { type: String, required: true, default: '1.0' },
    schemaJson: { type: Schema.Types.Mixed, required: true },
    status: { type: String, enum: ['DRAFT', 'PUBLISHED', 'ARCHIVED'], default: 'DRAFT' },
  },
  { timestamps: true }
);

FormTemplateSchema.index({ hospitalId: 1, name: 1, version: 1 }, { unique: true });

export const FormTemplateModel = model<IFormTemplateDocument>('FormTemplate', FormTemplateSchema);