import { Types } from 'mongoose';
import { JobApplicationModel, LeaveRequestModel, LicenseCredentialModel, CmeCourseModel, PerformanceAppraisalModel, } from './hr.model.js';
import { RecruitmentStage, LeaveStatus, } from './hr.types.js';
export class HrService {
    // --- Recruitment & Onboarding ---
    async createJobApplication(input) {
        return JobApplicationModel.create({
            ...input,
            stage: RecruitmentStage.APPLIED,
            appliedDate: new Date(),
        });
    }
    async getJobApplications(hospitalId) {
        return JobApplicationModel.find({ hospitalId }).sort({ createdAt: -1 }).limit(50).exec();
    }
    async updateApplicationStage(id, hospitalId, stage) {
        return JobApplicationModel.findOneAndUpdate({ _id: id, hospitalId }, { $set: { stage } }, { new: true }).exec();
    }
    // --- Leave & Attendance ---
    async createLeaveRequest(input) {
        return LeaveRequestModel.create({
            ...input,
            staffId: new Types.ObjectId(input.staffId),
            status: LeaveStatus.PENDING,
        });
    }
    async getLeaveRequests(hospitalId) {
        return LeaveRequestModel.find({ hospitalId })
            .populate('staffId', 'firstName lastName role department')
            .populate('approvedBy', 'firstName lastName role')
            .sort({ createdAt: -1 })
            .limit(50)
            .exec();
    }
    async updateLeaveStatus(id, hospitalId, status, approvedBy, rejectionReason) {
        const update = {
            status,
            approvedBy: new Types.ObjectId(approvedBy),
        };
        if (rejectionReason)
            update.rejectionReason = rejectionReason;
        return LeaveRequestModel.findOneAndUpdate({ _id: id, hospitalId }, { $set: update }, { new: true }).exec();
    }
    // --- License Credentials ---
    async createLicenseCredential(input) {
        const verificationStatus = new Date() > new Date(input.expiryDate) ? 'EXPIRED' : 'VERIFIED';
        return LicenseCredentialModel.create({
            ...input,
            staffId: new Types.ObjectId(input.staffId),
            verificationStatus,
        });
    }
    async getLicenseCredentials(hospitalId) {
        return LicenseCredentialModel.find({ hospitalId })
            .populate('staffId', 'firstName lastName role department email')
            .sort({ expiryDate: 1 })
            .limit(50)
            .exec();
    }
    // --- Training & CME (MedxLearn) ---
    async createCmeCourse(input) {
        return CmeCourseModel.create({
            ...input,
            staffId: new Types.ObjectId(input.staffId),
            completedAt: new Date(),
        });
    }
    async getCmeCourses(hospitalId) {
        return CmeCourseModel.find({ hospitalId })
            .populate('staffId', 'firstName lastName role department')
            .sort({ completedAt: -1 })
            .limit(50)
            .exec();
    }
    // --- Performance Appraisal ---
    async createAppraisal(input) {
        const overallRating = (input.clinicalCompetenceRating + input.punctualityRating + input.patientSatisfactionRating + input.teamworkRating) / 4;
        return PerformanceAppraisalModel.create({
            ...input,
            staffId: new Types.ObjectId(input.staffId),
            reviewerId: new Types.ObjectId(input.reviewerId),
            overallRating,
            evaluatedAt: new Date(),
        });
    }
    async getAppraisals(hospitalId) {
        return PerformanceAppraisalModel.find({ hospitalId })
            .populate('staffId', 'firstName lastName role department')
            .populate('reviewerId', 'firstName lastName role')
            .sort({ evaluatedAt: -1 })
            .limit(50)
            .exec();
    }
    // --- Summary Stats ---
    async getHrStats(hospitalId) {
        const [activeCandidatesCount, pendingLeaveCount, expiringLicensesCount, cmeAgg] = await Promise.all([
            JobApplicationModel.countDocuments({ hospitalId, stage: { $ne: RecruitmentStage.REJECTED } }),
            LeaveRequestModel.countDocuments({ hospitalId, status: LeaveStatus.PENDING }),
            LicenseCredentialModel.countDocuments({
                hospitalId,
                expiryDate: { $lte: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000) }, // expiring in 60 days
            }),
            CmeCourseModel.aggregate([
                { $match: { hospitalId: new Types.ObjectId(hospitalId) } },
                { $group: { _id: null, totalUnits: { $sum: '$cmeUnitsEarned' } } },
            ]),
        ]);
        return {
            activeCandidatesCount,
            pendingLeaveCount,
            expiringLicensesCount,
            totalCmeUnitsEarned: cmeAgg[0]?.totalUnits || 0,
        };
    }
}
export const hrService = new HrService();
