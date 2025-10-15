declare class PayrollService {
    createPayrollCycle(data: any): Promise<{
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
    getPayrollCycles(companyId: string): Promise<({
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
    generatePayslipsForCycle(cycleId: string): Promise<any[]>;
    getPayslipsByEmployee(employeeId: string): Promise<({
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
    approvePayslip(id: string): Promise<{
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
    createPayment(payslipId: string, amount: number): Promise<{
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
}
declare const _default: PayrollService;
export default _default;
//# sourceMappingURL=payroll.service.d.ts.map