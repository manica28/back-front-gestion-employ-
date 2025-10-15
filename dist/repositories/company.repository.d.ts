declare class CompanyRepository {
    create(data: any): Promise<{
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
    findAll(page?: number, limit?: number): Promise<{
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
    findById(id: string): Promise<({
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
    }) | null>;
    update(id: string, data: any): Promise<{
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
    delete(id: string): Promise<{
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
}
declare const _default: CompanyRepository;
export default _default;
//# sourceMappingURL=company.repository.d.ts.map