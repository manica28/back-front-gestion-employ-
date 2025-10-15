import { CompanyAccessRequestStatus } from '../generated/prisma/client';
declare class CompanyAccessRequestRepository {
    create(data: {
        requesterId: string;
        targetCompanyId: string;
        message?: string;
    }): Promise<{
        requester: {
            id: string;
            email: string;
            firstName: string;
            lastName: string;
            role: import("../generated/prisma").$Enums.Role;
        };
        targetCompany: {
            id: string;
            name: string;
        };
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        status: import("../generated/prisma").$Enums.CompanyAccessRequestStatus;
        requestedAt: Date;
        respondedAt: Date | null;
        message: string | null;
        requesterId: string;
        targetCompanyId: string;
        responderId: string | null;
    }>;
    findById(id: string): Promise<({
        requester: {
            id: string;
            email: string;
            firstName: string;
            lastName: string;
            role: import("../generated/prisma").$Enums.Role;
        };
        targetCompany: {
            id: string;
            name: string;
        };
        responder: {
            id: string;
            email: string;
            firstName: string;
            lastName: string;
            role: import("../generated/prisma").$Enums.Role;
        } | null;
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        status: import("../generated/prisma").$Enums.CompanyAccessRequestStatus;
        requestedAt: Date;
        respondedAt: Date | null;
        message: string | null;
        requesterId: string;
        targetCompanyId: string;
        responderId: string | null;
    }) | null>;
    findByRequester(requesterId: string, page?: number, limit?: number): Promise<{
        requests: ({
            targetCompany: {
                id: string;
                name: string;
            };
            responder: {
                id: string;
                email: string;
                firstName: string;
                lastName: string;
                role: import("../generated/prisma").$Enums.Role;
            } | null;
        } & {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            status: import("../generated/prisma").$Enums.CompanyAccessRequestStatus;
            requestedAt: Date;
            respondedAt: Date | null;
            message: string | null;
            requesterId: string;
            targetCompanyId: string;
            responderId: string | null;
        })[];
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    }>;
    findIncomingByCompany(companyId: string, page?: number, limit?: number): Promise<{
        requests: ({
            requester: {
                id: string;
                email: string;
                firstName: string;
                lastName: string;
                role: import("../generated/prisma").$Enums.Role;
            };
            responder: {
                id: string;
                email: string;
                firstName: string;
                lastName: string;
                role: import("../generated/prisma").$Enums.Role;
            } | null;
        } & {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            status: import("../generated/prisma").$Enums.CompanyAccessRequestStatus;
            requestedAt: Date;
            respondedAt: Date | null;
            message: string | null;
            requesterId: string;
            targetCompanyId: string;
            responderId: string | null;
        })[];
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    }>;
    updateStatus(id: string, status: CompanyAccessRequestStatus, responderId: string, message?: string): Promise<{
        requester: {
            id: string;
            email: string;
            firstName: string;
            lastName: string;
            role: import("../generated/prisma").$Enums.Role;
        };
        targetCompany: {
            id: string;
            name: string;
        };
        responder: {
            id: string;
            email: string;
            firstName: string;
            lastName: string;
            role: import("../generated/prisma").$Enums.Role;
        } | null;
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        status: import("../generated/prisma").$Enums.CompanyAccessRequestStatus;
        requestedAt: Date;
        respondedAt: Date | null;
        message: string | null;
        requesterId: string;
        targetCompanyId: string;
        responderId: string | null;
    }>;
    findPendingByCompany(companyId: string): Promise<({
        requester: {
            id: string;
            email: string;
            firstName: string;
            lastName: string;
            role: import("../generated/prisma").$Enums.Role;
        };
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        status: import("../generated/prisma").$Enums.CompanyAccessRequestStatus;
        requestedAt: Date;
        respondedAt: Date | null;
        message: string | null;
        requesterId: string;
        targetCompanyId: string;
        responderId: string | null;
    })[]>;
    hasApprovedAccess(userId: string, companyId: string): Promise<boolean>;
}
declare const _default: CompanyAccessRequestRepository;
export default _default;
//# sourceMappingURL=companyAccessRequest.repository.d.ts.map