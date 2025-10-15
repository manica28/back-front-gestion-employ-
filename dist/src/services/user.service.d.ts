declare class UserService {
    register(data: any): Promise<{
        role: import("../generated/prisma").$Enums.Role;
        id: string;
        email: string;
        password: string;
        firstName: string;
        lastName: string;
        createdAt: Date;
        updatedAt: Date;
        companyId: string | null;
    }>;
    login(email: string, password: string): Promise<{
        user: {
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
            } | null;
        } & {
            role: import("../generated/prisma").$Enums.Role;
            id: string;
            email: string;
            password: string;
            firstName: string;
            lastName: string;
            createdAt: Date;
            updatedAt: Date;
            companyId: string | null;
        };
        token: string;
    }>;
    getUserById(id: string): Promise<({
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
        } | null;
    } & {
        role: import("../generated/prisma").$Enums.Role;
        id: string;
        email: string;
        password: string;
        firstName: string;
        lastName: string;
        createdAt: Date;
        updatedAt: Date;
        companyId: string | null;
    }) | null>;
    updateUser(id: string, data: any): Promise<{
        role: import("../generated/prisma").$Enums.Role;
        id: string;
        email: string;
        password: string;
        firstName: string;
        lastName: string;
        createdAt: Date;
        updatedAt: Date;
        companyId: string | null;
    }>;
}
declare const _default: UserService;
export default _default;
//# sourceMappingURL=user.service.d.ts.map