import { Schema, model } from 'mongoose';
export var ExpenseCategory;
(function (ExpenseCategory) {
    ExpenseCategory["MEDICAL_SUPPLIES"] = "MEDICAL_SUPPLIES";
    ExpenseCategory["UTILITIES"] = "UTILITIES";
    ExpenseCategory["MAINTENANCE"] = "MAINTENANCE";
    ExpenseCategory["OXYGEN_REFILLS"] = "OXYGEN_REFILLS";
    ExpenseCategory["EQUIPMENT"] = "EQUIPMENT";
    ExpenseCategory["PHARMACY_STOCK"] = "PHARMACY_STOCK";
    ExpenseCategory["LAB_REAGENTS"] = "LAB_REAGENTS";
    ExpenseCategory["CATERING_FOOD"] = "CATERING_FOOD";
    ExpenseCategory["ADMINISTRATIVE"] = "ADMINISTRATIVE";
    ExpenseCategory["OTHER"] = "OTHER";
})(ExpenseCategory || (ExpenseCategory = {}));
export var ExpenseStatus;
(function (ExpenseStatus) {
    ExpenseStatus["PENDING"] = "PENDING";
    ExpenseStatus["APPROVED"] = "APPROVED";
    ExpenseStatus["PAID"] = "PAID";
    ExpenseStatus["REJECTED"] = "REJECTED";
})(ExpenseStatus || (ExpenseStatus = {}));
const ExpenseVoucherSchema = new Schema({
    hospitalId: { type: Schema.Types.ObjectId, ref: 'Account', required: true, index: true },
    voucherNumber: { type: String, required: true, unique: true, index: true },
    title: { type: String, required: true, trim: true },
    category: {
        type: String,
        enum: Object.values(ExpenseCategory),
        default: ExpenseCategory.OTHER,
        required: true,
        index: true,
    },
    amount: { type: Number, required: true, min: 0 },
    paymentMethod: { type: String, default: 'BANK_TRANSFER', trim: true },
    vendorName: { type: String, required: true, trim: true },
    status: {
        type: String,
        enum: Object.values(ExpenseStatus),
        default: ExpenseStatus.PENDING,
        required: true,
        index: true,
    },
    notes: { type: String, trim: true },
    approvedBy: { type: Schema.Types.ObjectId, ref: 'User' },
    requestedBy: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    expenseDate: { type: Date, default: Date.now, required: true },
}, { timestamps: true });
ExpenseVoucherSchema.index({ hospitalId: 1, status: 1, expenseDate: -1 });
const PayrollRecordSchema = new Schema({
    hospitalId: { type: Schema.Types.ObjectId, ref: 'Account', required: true, index: true },
    monthYear: { type: String, required: true, index: true },
    staffId: { type: Schema.Types.ObjectId, ref: 'Staff', required: true, index: true },
    staffName: { type: String, required: true, trim: true },
    designation: { type: String, required: true, trim: true },
    baseSalary: { type: Number, required: true, min: 0 },
    hazardAllowance: { type: Number, default: 0 },
    callDutyAllowance: { type: Number, default: 0 },
    transportAllowance: { type: Number, default: 0 },
    taxDeductions: { type: Number, default: 0 },
    pensionDeductions: { type: Number, default: 0 },
    netSalary: { type: Number, required: true, min: 0 },
    status: { type: String, enum: ['DRAFT', 'APPROVED', 'PAID'], default: 'DRAFT', required: true },
    paidAt: { type: Date },
    approvedBy: { type: Schema.Types.ObjectId, ref: 'User' },
}, { timestamps: true });
PayrollRecordSchema.index({ hospitalId: 1, monthYear: 1 });
const DepositWaiverSchema = new Schema({
    hospitalId: { type: Schema.Types.ObjectId, ref: 'Account', required: true, index: true },
    patientId: { type: Schema.Types.ObjectId, ref: 'Patient', required: true, index: true },
    type: { type: String, enum: ['DEPOSIT', 'DISCOUNT', 'WAIVER'], required: true },
    amount: { type: Number, required: true, min: 0 },
    reason: { type: String, required: true, trim: true },
    status: { type: String, enum: ['PENDING', 'APPROVED', 'REJECTED'], default: 'APPROVED', required: true },
    approvedBy: { type: Schema.Types.ObjectId, ref: 'User' },
    requestedBy: { type: Schema.Types.ObjectId, ref: 'User', required: true },
}, { timestamps: true });
DepositWaiverSchema.index({ hospitalId: 1, patientId: 1 });
export const ExpenseVoucherModel = model('ExpenseVoucher', ExpenseVoucherSchema);
export const PayrollRecordModel = model('PayrollRecord', PayrollRecordSchema);
export const DepositWaiverModel = model('DepositWaiver', DepositWaiverSchema);
