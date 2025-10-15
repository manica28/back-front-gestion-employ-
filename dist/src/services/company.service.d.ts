declare class CompanyService {
    createCompany(data: any): Promise<{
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
    }>;
    getCompanies(): Promise<({
        users: {
            role: import("../generated/prisma").$Enums.Role;
            id: string;
            email: string;
            password: string;
            firstName: string;
            lastName: string;
            createdAt: Date;
            updatedAt: Date;
            companyId: string | null;
        }[];
        employees: {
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
        }[];
        payRuns: {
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
        }[];
    } & {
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
    })[]>;
    getCompanyById(id: string): Promise<{
        users: {
            role: import("../generated/prisma").$Enums.Role;
            id: string;
            email: string;
            password: string;
            firstName: string;
            lastName: string;
            createdAt: Date;
            updatedAt: Date;
            companyId: string | null;
        }[];
        employees: {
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
        }[];
        payRuns: {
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
        }[];
    } & {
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
    }>;
    updateCompany(id: string, data: any): Promise<{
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
    }>;
    deleteCompany(id: string): Promise<{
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
    }>;
}
declare const _default: CompanyService;
export default _default;
//# sourceMappingURL=company.service.d.ts.map