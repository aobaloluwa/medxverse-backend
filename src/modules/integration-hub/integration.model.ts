import { Schema, model } from 'mongoose';
import {
  IConnectionDocument,
  IIntegrationMessageDocument,
  ConnectionStatus,
  MessageDirection,
  MessageStatus,
} from './integration.types.js';

const ConnectionSchema = new Schema<IConnectionDocument>(
  {
    hospitalId: { type: Schema.Types.ObjectId, ref: 'Account', required: true, index: true },
    name: { type: String, required: true, trim: true },
    type: { type: String, required: true, trim: true },
    endpoint: { type: String, required: true, trim: true },
    authConfig: { type: Schema.Types.Mixed },
    status: { type: String, enum: Object.values(ConnectionStatus), default: ConnectionStatus.UP },
  },
  { timestamps: true }
);

export const ConnectionModel = model<IConnectionDocument>('Connection', ConnectionSchema);

const IntegrationMessageSchema = new Schema<IIntegrationMessageDocument>(
  {
    hospitalId: { type: Schema.Types.ObjectId, ref: 'Account', required: true, index: true },
    connectionId: { type: Schema.Types.ObjectId, ref: 'Connection', required: true, index: true },
    direction: { type: String, enum: Object.values(MessageDirection), required: true },
    payloadRef: { type: String, required: true },
    status: { type: String, enum: Object.values(MessageStatus), default: MessageStatus.PENDING },
    retries: { type: Number, default: 0 },
    errorLog: { type: String },
  },
  { timestamps: true }
);

IntegrationMessageSchema.index({ hospitalId: 1, connectionId: 1 });

export const IntegrationMessageModel = model<IIntegrationMessageDocument>('IntegrationMessage', IntegrationMessageSchema);
