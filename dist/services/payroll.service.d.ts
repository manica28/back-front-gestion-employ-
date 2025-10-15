declare class PayrollService {
    createPayrollCycle(data: any): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        companyId: string;
        name: string;
        startDate: Date;
        endDate: Date;
        period: import("../generated/prisma").$Enums.PayPeriod;
        status: import("../generated/prisma").$Enums.PayRunStatus;
        createdBy: string;
        approvedBy: string | null;
        closedBy: string | null;
    }>;
    getPayrollCycles(companyId: string): Promise<({
        payslips: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            status: import("../generated/prisma").$Enums.PayslipStatus;
            approvedBy: string | null;
            grossSalary: import("../generated/prisma/runtime/library").Decimal;
            netSalary: import("../generated/prisma/runtime/library").Decimal;
            deductions: import("../generated/prisma/runtime/library").Decimal;
            bonuses: import("../generated/prisma/runtime/library").Decimal;
            generatedAt: Date;
            employeeId: string;
            payRunId: string;
        }[];
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        companyId: string;
        name: string;
        startDate: Date;
        endDate: Date;
        period: import("../generated/prisma").$Enums.PayPeriod;
        status: import("../generated/prisma").$Enums.PayRunStatus;
        createdBy: string;
        approvedBy: string | null;
        closedBy: string | null;
    })[]>;
    generatePayslipsForCycle(cycleId: string): Promise<({
        employee: {
            id: string;
            email: string | null;
            firstName: string;
            lastName: string;
            createdAt: Date;
            address: string | null;
            phone: string | null;
            position: string;
            contractType: import("../generated/prisma").$Enums.ContractType;
            salary: import("../generated/prisma/runtime/library").Decimal;
        };
        payRun: {
            company: {
                id: string;
                email: string | null;
                createdAt: Date;
                updatedAt: Date;
                name: string;
                address: string | null;
                phone: string | null;
                website: string | null;
                logo: string | null;
                isActive: boolean;
                canSuperAdminView: boolean;
            };
        } & {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            companyId: string;
            name: string;
            startDate: Date;
            endDate: Date;
            period: import("../generated/prisma").$Enums.PayPeriod;
            status: import("../generated/prisma").$Enums.PayRunStatus;
            createdBy: string;
            approvedBy: string | null;
            closedBy: string | null;
        };
        payments: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            createdBy: string;
            amount: import("../generated/prisma/runtime/library").Decimal;
            method: import("../generated/prisma").$Enums.PaymentMethod;
            paymentDate: Date;
            receiptPath: string | null;
            payslipId: string;
        }[];
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        status: import("../generated/prisma").$Enums.PayslipStatus;
        approvedBy: string | null;
        grossSalary: import("../generated/prisma/runtime/library").Decimal;
        netSalary: import("../generated/prisma/runtime/library").Decimal;
        deductions: import("../generated/prisma/runtime/library").Decimal;
        bonuses: import("../generated/prisma/runtime/library").Decimal;
        generatedAt: Date;
        employeeId: string;
        payRunId: string;
    })[]>;
    getPayslipsByEmployee(employeeId: string): Promise<({
        payRun: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            companyId: string;
            name: string;
            startDate: Date;
            endDate: Date;
            period: import("../generated/prisma").$Enums.PayPeriod;
            status: import("../generated/prisma").$Enums.PayRunStatus;
            createdBy: string;
            approvedBy: string | null;
            closedBy: string | null;
        };
        payments: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            createdBy: string;
            amount: import("../generated/prisma/runtime/library").Decimal;
            method: import("../generated/prisma").$Enums.PaymentMethod;
            paymentDate: Date;
            receiptPath: string | null;
            payslipId: string;
        }[];
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        status: import("../generated/prisma").$Enums.PayslipStatus;
        approvedBy: string | null;
        grossSalary: import("../generated/prisma/runtime/library").Decimal;
        netSalary: import("../generated/prisma/runtime/library").Decimal;
        deductions: import("../generated/prisma/runtime/library").Decimal;
        bonuses: import("../generated/prisma/runtime/library").Decimal;
        generatedAt: Date;
        employeeId: string;
        payRunId: string;
    })[]>;
    approvePayslip(id: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        status: import("../generated/prisma").$Enums.PayslipStatus;
        approvedBy: string | null;
        grossSalary: import("../generated/prisma/runtime/library").Decimal;
        netSalary: import("../generated/prisma/runtime/library").Decimal;
        deductions: import("../generated/prisma/runtime/library").Decimal;
        bonuses: import("../generated/prisma/runtime/library").Decimal;
        generatedAt: Date;
        employeeId: string;
        payRunId: string;
    }>;
    createPayment(payslipId: string, amount: string, method: string | undefined, createdBy: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        createdBy: string;
        amount: import("../generated/prisma/runtime/library").Decimal;
        method: import("../generated/prisma").$Enums.PaymentMethod;
        paymentDate: Date;
        receiptPath: string | null;
        payslipId: string;
    }>;
    getCompanyPayments(companyId: string): Promise<({
        payslip: {
            employee: {
                id: string;
                firstName: string;
                lastName: string;
            };
        } & {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            status: import("../generated/prisma").$Enums.PayslipStatus;
            approvedBy: string | null;
            grossSalary: import("../generated/prisma/runtime/library").Decimal;
            netSalary: import("../generated/prisma/runtime/library").Decimal;
            deductions: import("../generated/prisma/runtime/library").Decimal;
            bonuses: import("../generated/prisma/runtime/library").Decimal;
            generatedAt: Date;
            employeeId: string;
            payRunId: string;
        };
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        createdBy: string;
        amount: import("../generated/prisma/runtime/library").Decimal;
        method: import("../generated/prisma").$Enums.PaymentMethod;
        paymentDate: Date;
        receiptPath: string | null;
        payslipId: string;
    })[]>;
    approvePayRun(payRunId: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        companyId: string;
        name: string;
        startDate: Date;
        endDate: Date;
        period: import("../generated/prisma").$Enums.PayPeriod;
        status: import("../generated/prisma").$Enums.PayRunStatus;
        createdBy: string;
        approvedBy: string | null;
        closedBy: string | null;
    }>;
    closePayRun(payRunId: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        companyId: string;
        name: string;
        startDate: Date;
        endDate: Date;
        period: import("../generated/prisma").$Enums.PayPeriod;
        status: import("../generated/prisma").$Enums.PayRunStatus;
        createdBy: string;
        approvedBy: string | null;
        closedBy: string | null;
    }>;
    getPayRunPayslips(payRunId: string): Promise<({
        employee: {
            id: string;
            email: string | null;
            firstName: string;
            lastName: string;
            createdAt: Date;
            address: string | null;
            phone: string | null;
            position: string;
            contractType: import("../generated/prisma").$Enums.ContractType;
            salary: import("../generated/prisma/runtime/library").Decimal;
        };
        payRun: {
            company: {
                id: string;
                email: string | null;
                createdAt: Date;
                updatedAt: Date;
                name: string;
                address: string | null;
                phone: string | null;
                website: string | null;
                logo: string | null;
                isActive: boolean;
                canSuperAdminView: boolean;
            };
        } & {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            companyId: string;
            name: string;
            startDate: Date;
            endDate: Date;
            period: import("../generated/prisma").$Enums.PayPeriod;
            status: import("../generated/prisma").$Enums.PayRunStatus;
            createdBy: string;
            approvedBy: string | null;
            closedBy: string | null;
        };
        payments: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            createdBy: string;
            amount: import("../generated/prisma/runtime/library").Decimal;
            method: import("../generated/prisma").$Enums.PaymentMethod;
            paymentDate: Date;
            receiptPath: string | null;
            payslipId: string;
        }[];
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        status: import("../generated/prisma").$Enums.PayslipStatus;
        approvedBy: string | null;
        grossSalary: import("../generated/prisma/runtime/library").Decimal;
        netSalary: import("../generated/prisma/runtime/library").Decimal;
        deductions: import("../generated/prisma/runtime/library").Decimal;
        bonuses: import("../generated/prisma/runtime/library").Decimal;
        generatedAt: Date;
        employeeId: string;
        payRunId: string;
    })[]>;
    getSalaryCalculationDetails(employee: any, workedValue: number, grossSalary: number, attendancesCount?: number): string;
    /**
     * Fonction utilitaire pour calculer les heures travaillées à partir des checkIn/checkOut
     * @param checkIn - Heure d'entrée (format HH:MM)
     * @param checkOut - Heure de sortie (format HH:MM)
     * @returns Nombre d'heures travaillées (décimal)
     */
    calculateHoursFromTimestamps(checkIn: string, checkOut: string): number;
    /**
     * Fonction de calcul dynamique des salaires basée sur les présences réelles
     * @param employee - Données de l'employé
     * @param attendances - Liste des présences pour la période
     * @param startDate - Date de début de la période
     * @param endDate - Date de fin de la période
     * @returns Objet contenant le salaire calculé et les détails
     */
    calculateDynamicSalary(employee: any, attendances: any[], startDate: Date, endDate: Date): {
        grossSalary: number;
        workedValue: number;
        unit: string;
        calculationType: string;
        calculation: string;
        attendancesCount: number;
        contractType: any;
    };
    calculateSalaryByContractType(employee: any, workedValue: number, periodDays?: number): number;
    approvePayRunWithAllEmployees(payRunId: string, contractTypeFilter?: string[]): Promise<{
        payRun: ({
            company: {
                id: string;
                email: string | null;
                createdAt: Date;
                updatedAt: Date;
                name: string;
                address: string | null;
                phone: string | null;
                website: string | null;
                logo: string | null;
                isActive: boolean;
                canSuperAdminView: boolean;
            };
            payslips: {
                id: string;
                createdAt: Date;
                updatedAt: Date;
                status: import("../generated/prisma").$Enums.PayslipStatus;
                approvedBy: string | null;
                grossSalary: import("../generated/prisma/runtime/library").Decimal;
                netSalary: import("../generated/prisma/runtime/library").Decimal;
                deductions: import("../generated/prisma/runtime/library").Decimal;
                bonuses: import("../generated/prisma/runtime/library").Decimal;
                generatedAt: Date;
                employeeId: string;
                payRunId: string;
            }[];
        } & {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            companyId: string;
            name: string;
            startDate: Date;
            endDate: Date;
            period: import("../generated/prisma").$Enums.PayPeriod;
            status: import("../generated/prisma").$Enums.PayRunStatus;
            createdBy: string;
            approvedBy: string | null;
            closedBy: string | null;
        }) | null;
        payslips: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            status: import("../generated/prisma").$Enums.PayslipStatus;
            approvedBy: string | null;
            grossSalary: import("../generated/prisma/runtime/library").Decimal;
            netSalary: import("../generated/prisma/runtime/library").Decimal;
            deductions: import("../generated/prisma/runtime/library").Decimal;
            bonuses: import("../generated/prisma/runtime/library").Decimal;
            generatedAt: Date;
            employeeId: string;
            payRunId: string;
        }[];
        totalEmployees: number;
        contractTypeFilter: string[];
    }>;
    approvePayRunWithPayslips(payRunId: string, selectedEmployeeIds: string[]): Promise<{
        payRun: ({
            company: {
                id: string;
                email: string | null;
                createdAt: Date;
                updatedAt: Date;
                name: string;
                address: string | null;
                phone: string | null;
                website: string | null;
                logo: string | null;
                isActive: boolean;
                canSuperAdminView: boolean;
            };
            payslips: {
                id: string;
                createdAt: Date;
                updatedAt: Date;
                status: import("../generated/prisma").$Enums.PayslipStatus;
                approvedBy: string | null;
                grossSalary: import("../generated/prisma/runtime/library").Decimal;
                netSalary: import("../generated/prisma/runtime/library").Decimal;
                deductions: import("../generated/prisma/runtime/library").Decimal;
                bonuses: import("../generated/prisma/runtime/library").Decimal;
                generatedAt: Date;
                employeeId: string;
                payRunId: string;
            }[];
        } & {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            companyId: string;
            name: string;
            startDate: Date;
            endDate: Date;
            period: import("../generated/prisma").$Enums.PayPeriod;
            status: import("../generated/prisma").$Enums.PayRunStatus;
            createdBy: string;
            approvedBy: string | null;
            closedBy: string | null;
        }) | null;
        payslips: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            status: import("../generated/prisma").$Enums.PayslipStatus;
            approvedBy: string | null;
            grossSalary: import("../generated/prisma/runtime/library").Decimal;
            netSalary: import("../generated/prisma/runtime/library").Decimal;
            deductions: import("../generated/prisma/runtime/library").Decimal;
            bonuses: import("../generated/prisma/runtime/library").Decimal;
            generatedAt: Date;
            employeeId: string;
            payRunId: string;
        }[];
        totalEmployees: number;
        contractTypeFilter: string[];
    }>;
    /**
     * Fonction publique pour calculer dynamiquement le salaire d'un employé
     * basée sur ses données de présence pour une période donnée
     * @param employeeId - ID de l'employé
     * @param startDate - Date de début de la période
     * @param endDate - Date de fin de la période
     * @returns Objet contenant le salaire calculé et les détails
     */
    calculateEmployeeSalary(employeeId: string, startDate: Date, endDate: Date): Promise<{
        employee: {
            id: string;
            firstName: string;
            lastName: string;
            contractType: import("../generated/prisma").$Enums.ContractType;
            baseSalary: number;
        };
        calculation: {
            grossSalary: number;
            workedValue: number;
            unit: string;
            calculationType: string;
            calculation: string;
            attendancesCount: number;
            contractType: any;
        };
        period: {
            startDate: Date;
            endDate: Date;
        };
    }>;
    getCompanyPayslips(companyId: string): Promise<({
        employee: {
            id: string;
            firstName: string;
            lastName: string;
            position: string;
        };
        payRun: {
            id: string;
            name: string;
            startDate: Date;
            endDate: Date;
        };
        payments: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            createdBy: string;
            amount: import("../generated/prisma/runtime/library").Decimal;
            method: import("../generated/prisma").$Enums.PaymentMethod;
            paymentDate: Date;
            receiptPath: string | null;
            payslipId: string;
        }[];
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        status: import("../generated/prisma").$Enums.PayslipStatus;
        approvedBy: string | null;
        grossSalary: import("../generated/prisma/runtime/library").Decimal;
        netSalary: import("../generated/prisma/runtime/library").Decimal;
        deductions: import("../generated/prisma/runtime/library").Decimal;
        bonuses: import("../generated/prisma/runtime/library").Decimal;
        generatedAt: Date;
        employeeId: string;
        payRunId: string;
    })[]>;
    generateReceiptPDF(companyId: string, paymentId: string): Promise<{
        filePath: any;
    }>;
}
declare const _default: PayrollService;
export default _default;
//# sourceMappingURL=payroll.service.d.ts.map