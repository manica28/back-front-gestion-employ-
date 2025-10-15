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
        logo: string | null;
        isActive: boolean;
        canSuperAdminView: boolean;
    }>;
    getCompanies(page?: number, limit?: number): Promise<{
        companies: ({
            users: {
                id: string;
                email: string;
                password: string;
                firstName: string;
                lastName: string;
                role: import("../generated/prisma").$Enums.Role;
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
            logo: string | null;
            isActive: boolean;
            canSuperAdminView: boolean;
        })[];
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    }>;
    getCompanyById(id: string): Promise<{
        users: {
            id: string;
            email: string;
            password: string;
            firstName: string;
            lastName: string;
            role: import("../generated/prisma").$Enums.Role;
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
        logo: string | null;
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
        logo: string | null;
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
        logo: string | null;
        isActive: boolean;
        canSuperAdminView: boolean;
    }>;
    getCompanyUsers(companyId: string): Promise<{
        id: string;
        email: string;
        password: string;
        firstName: string;
        lastName: string;
        role: import("../generated/prisma").$Enums.Role;
        createdAt: Date;
        updatedAt: Date;
        companyId: string | null;
    }[]>;
    getAllEmployees(page?: number, limit?: number): Promise<{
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
declare const _default: CompanyService;
export default _default;
//# sourceMappingURL=company.service.d.ts.map