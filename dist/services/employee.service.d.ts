declare class EmployeeService {
    createEmployee(data: any): Promise<{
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
    }>;
    getEmployees(companyId: string): Promise<({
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
        attendances: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            status: import("../generated/prisma").$Enums.StatutPointage;
            employeeId: string;
            date: Date;
            checkIn: string | null;
            checkOut: string | null;
            hoursWorked: import("../generated/prisma/runtime/library").Decimal;
            notes: string | null;
        }[];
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
    })[]>;
    getEmployeeById(id: string): Promise<{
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
        attendances: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            status: import("../generated/prisma").$Enums.StatutPointage;
            employeeId: string;
            date: Date;
            checkIn: string | null;
            checkOut: string | null;
            hoursWorked: import("../generated/prisma/runtime/library").Decimal;
            notes: string | null;
        }[];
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
    }>;
    updateEmployee(id: string, data: any): Promise<{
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
    }>;
    deleteEmployee(id: string): Promise<{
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
    }>;
    calculateDaysWorked(employeeId: string, startDate: Date, endDate: Date): Promise<number>;
    generatePayslip(employeeId: string, payRunId: string, grossSalary: number, deductions: number, bonuses: number): Promise<{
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
}
declare const _default: EmployeeService;
export default _default;
//# sourceMappingURL=employee.service.d.ts.map