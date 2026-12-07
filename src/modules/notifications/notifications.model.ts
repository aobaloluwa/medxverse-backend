import { Schema, model } from 'mongoose';
import {
  INotificationDocument,
  NotificationType,
  NotificationPriority,
  NotificationChannel,
  NotificationStatus,
  INotificationTemplateDocument,
  INotificationCampaignDocument,
} from './notifications.types.js';

const NotificationSchema = new Schema<INotificationDocument>(
  {
    hospitalId: { type: Schema.Types.ObjectId, ref: 'Account', required: true, index: true },
    recipientId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    senderId: { type: Schema.Types.ObjectId, ref: 'User' },
    type: {
      type: String,
      enum: Object.values(NotificationType),
      default: NotificationType.GENERAL,
      required: true,
      index: true,
    },
    priority: {
      type: String,
      enum: Object.values(NotificationPriority),
      default: NotificationPriority.MEDIUM,
      required: true,
    },
    channel: {
      type: String,
      enum: Object.values(NotificationChannel),
      default: NotificationChannel.IN_APP,
      required: true,
    },
    title: { type: String, required: true, trim: true },
    message: { type: String, required: true, trim: true },
    data: { type: Schema.Types.Mixed, default: {} },
    status: {
      type: String,
      enum: Object.values(NotificationStatus),
      default: NotificationStatus.UNREAD,
      required: true,
      index: true,
    },
    readAt: { type: Date },
    expiresAt: { type: Date },
  },
  { timestamps: true }
);

// Compound indexes for optimal query execution
NotificationSchema.index({ recipientId: 1, status: 1, createdAt: -1 });
NotificationSchema.index({ hospitalId: 1, recipientId: 1 });

export const NotificationModel = model<INotificationDocument>(
  'Notification',
  NotificationSchema
);

const NotificationTemplateSchema = new Schema<INotificationTemplateDocument>(
  {
    hospitalId: { type: Schema.Types.ObjectId, ref: 'Account', required: true, index: true },
    name: { type: String, required: true, trim: true },
    channel: { type: String, enum: Object.values(NotificationChannel), required: true },
    subject: { type: String, trim: true },
    bodyTemplate: { type: String, required: true },
    variables: [{ type: String }],
  },
  { timestamps: true }
);

export const NotificationTemplateModel = model<INotificationTemplateDocument>('NotificationTemplate', NotificationTemplateSchema);

const NotificationCampaignSchema = new Schema<INotificationCampaignDocument>(
  {
    hospitalId: { type: Schema.Types.ObjectId, ref: 'Account', required: true, index: true },
    name: { type: String, required: true, trim: true },
    templateId: { type: Schema.Types.ObjectId, ref: 'NotificationTemplate', required: true },
    targetAudience: { type: String, required: true },
    status: { type: String, enum: ['DRAFT', 'SCHEDULED', 'RUNNING', 'COMPLETED', 'FAILED'], default: 'DRAFT' },
    scheduledAt: { type: Date },
    completedAt: { type: Date },
    stats: {
      sent: { type: Number, default: 0 },
      delivered: { type: Number, default: 0 },
      failed: { type: Number, default: 0 },
    },
  },
  { timestamps: true }
);

export const NotificationCampaignModel = model<INotificationCampaignDocument>('NotificationCampaign', NotificationCampaignSchema);