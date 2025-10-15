declare class EmployeeRepository {
    create(data: any): Promise<{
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
    findAll(companyId: string): Promise<({
        company: {
            id: string;
            email: string | null;
            createdAt: Date;
            updatedAt: Date;
            name: string;
            address: string | null;
            phone: string | null;
            website: string | null;
            isActive: boolean;
            canSuperAdminView: boolean;
        };
        attendances: {
            id: string;
            status: import("../generated/prisma").$Enums.StatutPointage;
            createdAt: Date;
            updatedAt: Date;
            employeeId: string;
            date: Date;
            hoursWorked: import("../generated/prisma/runtime/library").Decimal;
        }[];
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
    findById(id: string): Promise<({
        company: {
            id: string;
            email: string | null;
            createdAt: Date;
            updatedAt: Date;
            name: string;
            address: string | null;
            phone: string | null;
            website: string | null;
            isActive: boolean;
            canSuperAdminView: boolean;
        };
        attendances: {
            id: string;
            status: import("../generated/prisma").$Enums.StatutPointage;
            createdAt: Date;
            updatedAt: Date;
            employeeId: string;
            date: Date;
            hoursWorked: import("../generated/prisma/runtime/library").Decimal;
        }[];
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
    }) | null>;
    update(id: string, data: any): Promise<{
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
    delete(id: string): Promise<{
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
    findByCompanyAndStatus(companyId: string, isActive: boolean): Promise<{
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
    }[]>;
}
declare const _default: EmployeeRepository;
export default _default;
//# sourceMappingURL=employee.repository.d.ts.map