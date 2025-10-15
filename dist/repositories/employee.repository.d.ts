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
    }) | null>;
    findByEmail(email: string): Promise<{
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
    } | null>;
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
    findAllWithCompany(page?: number, limit?: number): Promise<{
        employees: ({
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
        })[];
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    }>;
}
declare const _default: EmployeeRepository;
export default _default;
//# sourceMappingURL=employee.repository.d.ts.map