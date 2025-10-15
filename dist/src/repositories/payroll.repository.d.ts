declare class PayrollRepository {
    createCycle(data: any): Promise<{
        id: string;
        status: import("../generated/prisma").$Enums.PayRunStatus;
        createdAt: Date;
        updatedAt: Date;
        companyId: string;
        name: string;
        startDate: Date;
        endDate: Date;
        period: import("../generated/prisma").$Enums.PayPeriod;
        createdBy: string;
        approvedBy: string | null;
        closedBy: string | null;
    }>;
    findCyclesByCompany(companyId: string): Promise<({
        payslips: {
            id: string;
            status: import("../generated/prisma").$Enums.PayslipStatus;
            createdAt: Date;
            updatedAt: Date;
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
        status: import("../generated/prisma").$Enums.PayRunStatus;
        createdAt: Date;
        updatedAt: Date;
        companyId: string;
        name: string;
        startDate: Date;
        endDate: Date;
        period: import("../generated/prisma").$Enums.PayPeriod;
        createdBy: string;
        approvedBy: string | null;
        closedBy: string | null;
    })[]>;
    findCycleById(id: string): Promise<({
        payslips: {
            id: string;
            status: import("../generated/prisma").$Enums.PayslipStatus;
            createdAt: Date;
            updatedAt: Date;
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
        status: import("../generated/prisma").$Enums.PayRunStatus;
        createdAt: Date;
        updatedAt: Date;
        companyId: string;
        name: string;
        startDate: Date;
        endDate: Date;
        period: import("../generated/prisma").$Enums.PayPeriod;
        createdBy: string;
        approvedBy: string | null;
        closedBy: string | null;
    }) | null>;
    updateCycle(id: string, data: any): Promise<{
        id: string;
        status: import("../generated/prisma").$Enums.PayRunStatus;
        createdAt: Date;
        updatedAt: Date;
        companyId: string;
        name: string;
        startDate: Date;
        endDate: Date;
        period: import("../generated/prisma").$Enums.PayPeriod;
        createdBy: string;
        approvedBy: string | null;
        closedBy: string | null;
    }>;
    createPayslip(data: any): Promise<{
        id: string;
        status: import("../generated/prisma").$Enums.PayslipStatus;
        createdAt: Date;
        updatedAt: Date;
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
            status: import("../generated/prisma").$Enums.PayRunStatus;
            createdAt: Date;
            updatedAt: Date;
            companyId: string;
            name: string;
            startDate: Date;
            endDate: Date;
            period: import("../generated/prisma").$Enums.PayPeriod;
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
        status: import("../generated/prisma").$Enums.PayslipStatus;
        createdAt: Date;
        updatedAt: Date;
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
            id: string;
            status: import("../generated/prisma").$Enums.PayRunStatus;
            createdAt: Date;
            updatedAt: Date;
            companyId: string;
            name: string;
            startDate: Date;
            endDate: Date;
            period: import("../generated/prisma").$Enums.PayPeriod;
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
        status: import("../generated/prisma").$Enums.PayslipStatus;
        createdAt: Date;
        updatedAt: Date;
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
        status: import("../generated/prisma").$Enums.PayslipStatus;
        createdAt: Date;
        updatedAt: Date;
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
}
declare const _default: PayrollRepository;
export default _default;
//# sourceMappingURL=payroll.repository.d.ts.map