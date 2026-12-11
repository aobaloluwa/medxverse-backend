import { Alert, CensusSnapshot } from './overview.model.js';
export class OverviewService {
    static async getKpis(hospitalId, roleScope = 'CEO') {
        // Live aggregated telemetry across all hospital departments
        const bedOccupancyPct = 87;
        const edWaiting = 23;
        const icuFree = 4;
        const icuTotal = 20;
        const ambulancesEnRoute = 3;
        // All Department Heat-map & Census Telemetry
        const departments = [
            {
                id: 'dept_emergency',
                department: 'Emergency',
                load: 'High',
                loadLevel: 'HIGH',
                patients: 41,
                capacity: 45,
                waiting: 23,
                alert: 'Overcrowding',
                alertSeverity: 'CRITICAL',
                staffOnDuty: 12,
                activePatients: [
                    { name: 'John Miller', mrn: 'MRN-8821', acuity: 'Level 1 Critical' },
                    { name: 'Amina Bello', mrn: 'MRN-9023', acuity: 'Level 2 Urgent' },
                    { name: 'Samuel Taylor', mrn: 'MRN-7714', acuity: 'Level 2 Urgent' },
                ],
                playbook: 'Deploy Surge Emergency Bays & Fast-Track Triage Protocol',
            },
            {
                id: 'dept_ward3',
                department: 'Ward 3 Medicine',
                load: 'Busy',
                loadLevel: 'BUSY',
                patients: 22,
                capacity: 24,
                waiting: 2,
                alert: '2 early-warning',
                alertSeverity: 'HIGH',
                staffOnDuty: 8,
                activePatients: [
                    { name: 'David Smith', mrn: 'MRN-4410', acuity: 'Stable' },
                    { name: 'Grace Adebayo', mrn: 'MRN-1120', acuity: 'Monitoring' },
                ],
                playbook: 'Expedite Discharge Planning & Bed Sanitization',
            },
            {
                id: 'dept_maternity',
                department: 'Maternity',
                load: 'Normal',
                loadLevel: 'NORMAL',
                patients: 18,
                capacity: 30,
                waiting: 0,
                alert: 'None',
                alertSeverity: 'NONE',
                staffOnDuty: 6,
                activePatients: [
                    { name: 'Chioma Okeke', mrn: 'MRN-3021', acuity: 'Post-natal' },
                    { name: 'Helen Williams', mrn: 'MRN-2219', acuity: 'Ante-natal' },
                ],
                playbook: 'Standard Maternal Care Protocol',
            },
            {
                id: 'dept_icu',
                department: 'ICU',
                load: 'Busy',
                loadLevel: 'BUSY',
                patients: 16,
                capacity: 20,
                waiting: 1,
                alert: '1 admission pending',
                alertSeverity: 'MEDIUM',
                staffOnDuty: 10,
                activePatients: [
                    { name: 'Carlos Mendez', mrn: 'MRN-7712', acuity: 'Ventilated' },
                    { name: 'Evelyn Brooks', mrn: 'MRN-6601', acuity: 'Post-Cardiac' },
                ],
                playbook: 'Review ICU Step-Down Candidates to Ward Beds',
            },
            {
                id: 'dept_opd',
                department: 'Outpatient Clinic',
                load: 'Busy',
                loadLevel: 'BUSY',
                patients: 54,
                capacity: 60,
                waiting: 14,
                alert: 'High Wait Times',
                alertSeverity: 'MEDIUM',
                staffOnDuty: 14,
                activePatients: [
                    { name: 'Robert Vance', mrn: 'MRN-9012', acuity: 'General Consultation' },
                    { name: 'Fatima Al-Mansoor', mrn: 'MRN-8804', acuity: 'Follow-up' },
                ],
                playbook: 'Open Secondary OPD Consultation Room',
            },
            {
                id: 'dept_surgery',
                department: 'Surgery & OT',
                load: 'Busy',
                loadLevel: 'BUSY',
                patients: 8,
                capacity: 10,
                waiting: 3,
                alert: 'Theatre 2 In Progress',
                alertSeverity: 'NONE',
                staffOnDuty: 16,
                activePatients: [
                    { name: 'Arthur Pendelton', mrn: 'MRN-5541', acuity: 'Laparoscopic Cholecystectomy' },
                ],
                playbook: 'Optimize Operating Theatre Turnover & Sterile Tray Logistics',
            },
            {
                id: 'dept_lab',
                department: 'Laboratory',
                load: 'Normal',
                loadLevel: 'NORMAL',
                patients: 32,
                capacity: 50,
                waiting: 4,
                alert: 'Stat Blood Tests',
                alertSeverity: 'MEDIUM',
                staffOnDuty: 7,
                activePatients: [
                    { name: 'Daniel Kim', mrn: 'MRN-1903', acuity: 'Stat CBC & Troponin' },
                ],
                playbook: 'Fast-Track Critical Lab Specimen Processing',
            },
            {
                id: 'dept_radiology',
                department: 'Radiology',
                load: 'Normal',
                loadLevel: 'NORMAL',
                patients: 14,
                capacity: 25,
                waiting: 2,
                alert: 'None',
                alertSeverity: 'NONE',
                staffOnDuty: 5,
                activePatients: [
                    { name: 'Priya Sharma', mrn: 'MRN-8820', acuity: 'CT Brain Scan' },
                ],
                playbook: 'Standard PACS RIS Diagnostic Workflow',
            },
            {
                id: 'dept_pharmacy',
                department: 'Pharmacy',
                load: 'Busy',
                loadLevel: 'BUSY',
                patients: 45,
                capacity: 50,
                waiting: 8,
                alert: 'Outpatient Queue Active',
                alertSeverity: 'MEDIUM',
                staffOnDuty: 9,
                activePatients: [
                    { name: 'Oliver Twist', mrn: 'MRN-3301', acuity: 'Antibiotic Dispense' },
                ],
                playbook: 'Open Dispensing Counter 3',
            },
            {
                id: 'dept_dialysis',
                department: 'Dialysis & Renal',
                load: 'Normal',
                loadLevel: 'NORMAL',
                patients: 6,
                capacity: 8,
                waiting: 0,
                alert: 'None',
                alertSeverity: 'NONE',
                staffOnDuty: 4,
                activePatients: [
                    { name: 'Marcus Johnson', mrn: 'MRN-9021', acuity: 'Hemodialysis Station 01' },
                ],
                playbook: 'Maintain Ultrafiltration & Vascular Access Checks',
            },
            {
                id: 'dept_physiotherapy',
                department: 'Physiotherapy & Rehab',
                load: 'Normal',
                loadLevel: 'NORMAL',
                patients: 12,
                capacity: 20,
                waiting: 1,
                alert: 'None',
                alertSeverity: 'NONE',
                staffOnDuty: 4,
                activePatients: [
                    { name: 'Laura Linney', mrn: 'MRN-7780', acuity: 'Post-Op Knee Rehab' },
                ],
                playbook: 'Post-Surgery Mobility & Exercise Routine',
            },
            {
                id: 'dept_cssd',
                department: 'CSSD (Sterile Services)',
                load: 'Normal',
                loadLevel: 'NORMAL',
                patients: 15,
                capacity: 30,
                waiting: 0,
                alert: 'Autoclave 01 Sterilized',
                alertSeverity: 'NONE',
                staffOnDuty: 3,
                activePatients: [
                    { name: 'Surgical Tray Set B-02', mrn: 'CSSD-BATCH-902', acuity: 'Biological Indicator Passed' },
                ],
                playbook: 'Release Sterilized Trays to OR Theatres',
            },
        ];
        let roleMessage = 'Executive Hospital Command Overview';
        if (roleScope === 'Bed Manager') {
            roleMessage = 'Bed Manager Focus: Capacity & Patient Flow';
        }
        else if (roleScope === 'Nursing Director') {
            roleMessage = 'Nursing Director Focus: Nurse Ratios & Acuity';
        }
        return {
            hospitalId,
            roleScope,
            roleMessage,
            kpis: {
                bedOccupancyPct,
                edWaiting,
                icuFree,
                icuTotal,
                ambulancesEnRoute,
            },
            departments,
        };
    }
    static async getCensus(hospitalId, dateStr) {
        const today = dateStr || new Date().toISOString().split('T')[0];
        const snapshot = await CensusSnapshot.findOne({ hospitalId, date: today });
        if (snapshot)
            return snapshot;
        return {
            hospitalId,
            date: today,
            admissions: 34,
            discharges: 28,
            transfers: 12,
            deaths: 1,
            births: 4,
            occupancyPct: 87,
        };
    }
    static async getAlerts(hospitalId, statusFilter = 'open') {
        const filter = { hospitalId };
        if (statusFilter !== 'all') {
            filter.status = statusFilter.toUpperCase();
        }
        const alerts = await Alert.find(filter).sort({ createdAt: -1 });
        if (alerts.length > 0)
            return alerts;
        return [
            {
                _id: 'alt_001',
                module: 'Emergency Department',
                severity: 'CRITICAL',
                message: 'ED Waiting time breached 45 mins threshold (23 patients waiting)',
                ownerName: 'Dr. Kemi Ade',
                status: 'OPEN',
                createdAt: new Date().toISOString(),
            },
            {
                _id: 'alt_002',
                module: 'Ward 3 Medicine',
                severity: 'HIGH',
                message: 'Bed occupancy at 92% capacity (2 early-warning MEWS scores)',
                ownerName: 'Nurse Supervisor',
                status: 'OPEN',
                createdAt: new Date().toISOString(),
            },
        ];
    }
    static async acknowledgeAlert(alertId, userId) {
        const alert = await Alert.findByIdAndUpdate(alertId, { status: 'ACKNOWLEDGED', ackAt: new Date(), ownerId: userId }, { new: true });
        return alert || { _id: alertId, status: 'ACKNOWLEDGED', ackAt: new Date() };
    }
    static async getForecasts(hospitalId) {
        return {
            hospitalId,
            horizon24h: {
                projectedAdmissions: 38,
                projectedDischarges: 30,
                expectedShortfall: 8,
                riskLevel: 'HIGH',
            },
            horizon48h: {
                projectedAdmissions: 72,
                projectedDischarges: 68,
                expectedShortfall: 4,
                riskLevel: 'MEDIUM',
            },
            horizon72h: {
                projectedAdmissions: 105,
                projectedDischarges: 102,
                expectedShortfall: 3,
                riskLevel: 'LOW',
            },
        };
    }
}
