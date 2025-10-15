declare class PayrollRepository {
    createCycle(data: any): Promise<{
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
    findCyclesByCompany(companyId: string): Promise<({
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
    findCycleById(id: string): Promise<({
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
    }) | null>;
    updateCycle(id: string, data: any): Promise<{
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
    createPayslip(data: any): Promise<{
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
    findPayslipsByEmployee(employeeId: string): Promise<({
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
    findPayslipById(id: string): Promise<({
        employee: {
            id: string;
            email: string | null;
            firstName: string;
            lastName: string;
            createdAt: Date;
            updatedAt: Date;
            companyId: string;
            address: string | null;
            phone: string | null;
            isActive: boolean;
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
    }) | null>;
    updatePayslip(id: string, data: any): Promise<{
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
    createPayment(data: any): Promise<{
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
    findPaymentsByPayslip(payslipId: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        createdBy: string;
        amount: import("../generated/prisma/runtime/library").Decimal;
        method: import("../generated/prisma").$Enums.PaymentMethod;
        paymentDate: Date;
        receiptPath: string | null;
        payslipId: string;
    }[]>;
    findPayslipsByPayRun(payRunId: string): Promise<({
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
}
declare const _default: PayrollRepository;
export default _default;
//# sourceMappingURL=payroll.repository.d.ts.map