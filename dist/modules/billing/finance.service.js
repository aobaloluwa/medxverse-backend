import { Types } from 'mongoose';
import { ExpenseVoucherModel, PayrollRecordModel, DepositWaiverModel, ExpenseStatus, } from './finance.model.js';
import { ChargeModel, PaymentModel } from './billing.model.js';
export class FinanceService {
    generateVoucherNumber() {
        const chars = '0123456789';
        let code = 'EXP-';
        for (let i = 0; i < 5; i++) {
            code += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        return code;
    }
    // --- Expenses ---
    async createExpense(data) {
        const voucherNumber = this.generateVoucherNumber();
        return ExpenseVoucherModel.create({
            ...data,
            voucherNumber,
            status: ExpenseStatus.APPROVED,
            expenseDate: new Date(),
        });
    }
    async getExpenses(hospitalId) {
        return ExpenseVoucherModel.find({ hospitalId })
            .populate('requestedBy', 'firstName lastName role')
            .sort({ expenseDate: -1 })
            .limit(50)
            .exec();
    }
    // --- Payroll ---
    async createPayroll(data) {
        const gross = data.baseSalary + (data.hazardAllowance || 0) + (data.callDutyAllowance || 0) + (data.transportAllowance || 0);
        const deductions = (data.taxDeductions || 0) + (data.pensionDeductions || 0);
        const netSalary = Math.max(0, gross - deductions);
        return PayrollRecordModel.create({
            ...data,
            netSalary,
            status: 'APPROVED',
            paidAt: new Date(),
        });
    }
    async getPayroll(hospitalId, monthYear) {
        const filter = { hospitalId };
        if (monthYear)
            filter.monthYear = monthYear;
        return PayrollRecordModel.find(filter)
            .populate('staffId', 'firstName lastName role department')
            .sort({ createdAt: -1 })
            .limit(50)
            .exec();
    }
    // --- Deposits / Waivers ---
    async createWaiverOrDeposit(data) {
        return DepositWaiverModel.create({
            ...data,
            status: 'APPROVED',
        });
    }
    async getWaivers(hospitalId) {
        return DepositWaiverModel.find({ hospitalId })
            .populate('patientId', 'firstName lastName mrn')
            .sort({ createdAt: -1 })
            .limit(50)
            .exec();
    }
    // --- General Ledger & Finance Summary ---
    async getFinanceSummary(hospitalId) {
        const [payments, expenses, payrolls, departmentCharges] = await Promise.all([
            PaymentModel.aggregate([
                { $match: { hospitalId: new Types.ObjectId(hospitalId) } },
                { $group: { _id: null, total: { $sum: '$amount' } } },
            ]),
            ExpenseVoucherModel.aggregate([
                { $match: { hospitalId: new Types.ObjectId(hospitalId) } },
                { $group: { _id: null, total: { $sum: '$amount' } } },
            ]),
            PayrollRecordModel.aggregate([
                { $match: { hospitalId: new Types.ObjectId(hospitalId) } },
                { $group: { _id: null, total: { $sum: '$netSalary' } } },
            ]),
            ChargeModel.aggregate([
                { $match: { hospitalId: new Types.ObjectId(hospitalId) } },
                { $group: { _id: '$category', total: { $sum: '$netAmount' } } },
            ]),
        ]);
        const totalRevenue = payments[0]?.total || 0;
        const totalExpenses = expenses[0]?.total || 0;
        const totalPayrollPaid = payrolls[0]?.total || 0;
        const netProfit = totalRevenue - (totalExpenses + totalPayrollPaid);
        const departmentRevenue = {};
        departmentCharges.forEach((item) => {
            if (item._id) {
                departmentRevenue[item._id] = item.total;
            }
        });
        return {
            totalRevenue,
            totalExpenses,
            totalPayrollPaid,
            netProfit,
            departmentRevenue,
        };
    }
}
export const financeService = new FinanceService();
