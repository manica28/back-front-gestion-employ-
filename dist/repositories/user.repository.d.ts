declare class UserRepository {
    create(data: any): Promise<{
        id: string;
        email: string;
        password: string;
        firstName: string;
        lastName: string;
        role: import("../generated/prisma").$Enums.Role;
        createdAt: Date;
        updatedAt: Date;
        companyId: string | null;
    }>;
    findByEmail(email: string): Promise<({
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
        } | null;
    } & {
        id: string;
        email: string;
        password: string;
        firstName: string;
        lastName: string;
        role: import("../generated/prisma").$Enums.Role;
        createdAt: Date;
        updatedAt: Date;
        companyId: string | null;
    }) | null>;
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
        } | null;
    } & {
        id: string;
        email: string;
        password: string;
        firstName: string;
        lastName: string;
        role: import("../generated/prisma").$Enums.Role;
        createdAt: Date;
        updatedAt: Date;
        companyId: string | null;
    }) | null>;
    findByCompany(companyId: string): Promise<{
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
    update(id: string, data: any): Promise<{
        id: string;
        email: string;
        password: string;
        firstName: string;
        lastName: string;
        role: import("../generated/prisma").$Enums.Role;
        createdAt: Date;
        updatedAt: Date;
        companyId: string | null;
    }>;
    delete(id: string): Promise<{
        id: string;
        email: string;
        password: string;
        firstName: string;
        lastName: string;
        role: import("../generated/prisma").$Enums.Role;
        createdAt: Date;
        updatedAt: Date;
        companyId: string | null;
    }>;
}
declare const _default: UserRepository;
export default _default;
//# sourceMappingURL=user.repository.d.ts.map