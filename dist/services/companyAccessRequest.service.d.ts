declare class CompanyAccessRequestService {
    createRequest(requesterId: string, targetCompanyId: string, message?: string): Promise<{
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
    getOutgoingRequests(requesterId: string, page?: number, limit?: number): Promise<{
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
    getIncomingRequests(companyId: string, userId: string, page?: number, limit?: number): Promise<{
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
    approveRequest(requestId: string, responderId: string, message?: string): Promise<{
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
    denyRequest(requestId: string, responderId: string, message?: string): Promise<{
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
    updateRequest(requestId: string, responderId: string, action: string, message?: string): Promise<{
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
    getRequestById(id: string): Promise<{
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
    getCompaniesForAccessRequest(userId: string, page?: number, limit?: number): Promise<{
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
}
declare const _default: CompanyAccessRequestService;
export default _default;
//# sourceMappingURL=companyAccessRequest.service.d.ts.map