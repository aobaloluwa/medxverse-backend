import { Document, Types } from 'mongoose';

export enum ConnectionStatus {
  UP = 'UP',
  DOWN = 'DOWN',
  MAINTENANCE = 'MAINTENANCE',
}

export enum MessageDirection {
  INBOUND = 'INBOUND',
  OUTBOUND = 'OUTBOUND',
}

export enum MessageStatus {
  PENDING = 'PENDING',
  PROCESSED = 'PROCESSED',
  FAILED = 'FAILED',
  RETRYING = 'RETRYING',
}

export interface IConnection {
  hospitalId: Types.ObjectId;
  name: string;
  type: string; // e.g. REST, ASTM, DICOM, WEBHOOK
  endpoint: string;
  authConfig?: any;
  status: ConnectionStatus;
}

export interface IConnectionDocument extends IConnection, Document {
  createdAt: Date;
  updatedAt: Date;
}

export interface IIntegrationMessage {
  hospitalId: Types.ObjectId;
  connectionId: Types.ObjectId;
  direction: MessageDirection;
  payloadRef: string;
  status: MessageStatus;
  retries: number;
  errorLog?: string;
}

export interface IIntegrationMessageDocument extends IIntegrationMessage, Document {
  createdAt: Date;
  updatedAt: Date;
}
