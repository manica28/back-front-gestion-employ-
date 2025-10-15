import prisma from '../prisma/client';
import { CompanyAccessRequestStatus } from '../generated/prisma/client';
class CompanyAccessRequestRepository {
    async create(data) {
        return await prisma.companyAccessRequest.create({
            data,
            include: {
                requester: {
                    select: {
                        id: true,
                        firstName: true,
                        lastName: true,
                        email: true,
                        role: true
                    }
                },
                targetCompany: {
                    select: {
                        id: true,
                        name: true
                    }
                }
            }
        });
    }
    async findById(id) {
        return await prisma.companyAccessRequest.findUnique({
            where: { id },
            include: {
                requester: {
                    select: {
                        id: true,
                        firstName: true,
                        lastName: true,
                        email: true,
                        role: true
                    }
                },
                targetCompany: {
                    select: {
                        id: true,
                        name: true
                    }
                },
                responder: {
                    select: {
                        id: true,
                        firstName: true,
                        lastName: true,
                        email: true,
                        role: true
                    }
                }
            }
        });
    }
    async findByRequester(requesterId, page = 1, limit = 10) {
        const skip = (page - 1) * limit;
        const [requests, total] = await Promise.all([
            prisma.companyAccessRequest.findMany({
                where: { requesterId },
                include: {
                    targetCompany: {
                        select: {
                            id: true,
                            name: true
                        }
                    },
                    responder: {
                        select: {
                            id: true,
                            firstName: true,
                            lastName: true,
                            email: true,
                            role: true
                        }
                    }
                },
                orderBy: { requestedAt: 'desc' },
                skip,
                take: limit
            }),
            prisma.companyAccessRequest.count({
                where: { requesterId }
            })
        ]);
        return {
            requests,
            total,
            page,
            limit,
            totalPages: Math.ceil(total / limit)
        };
    }
    async findIncomingByCompany(companyId, page = 1, limit = 10) {
        const skip = (page - 1) * limit;
        const [requests, total] = await Promise.all([
            prisma.companyAccessRequest.findMany({
                where: { targetCompanyId: companyId },
                include: {
                    requester: {
                        select: {
                            id: true,
                            firstName: true,
                            lastName: true,
                            email: true,
                            role: true
                        }
                    },
                    responder: {
                        select: {
                            id: true,
                            firstName: true,
                            lastName: true,
                            email: true,
                            role: true
                        }
                    }
                },
                orderBy: { requestedAt: 'desc' },
                skip,
                take: limit
            }),
            prisma.companyAccessRequest.count({
                where: { targetCompanyId: companyId }
            })
        ]);
        return {
            requests,
            total,
            page,
            limit,
            totalPages: Math.ceil(total / limit)
        };
    }
    async updateStatus(id, status, responderId, message) {
        const data = {
            status,
            responderId,
            respondedAt: new Date()
        };
        if (message !== undefined) {
            data.message = message;
        }
        return await prisma.companyAccessRequest.update({
            where: { id },
            data,
            include: {
                requester: {
                    select: {
                        id: true,
                        firstName: true,
                        lastName: true,
                        email: true,
                        role: true
                    }
                },
                targetCompany: {
                    select: {
                        id: true,
                        name: true
                    }
                },
                responder: {
                    select: {
                        id: true,
                        firstName: true,
                        lastName: true,
                        email: true,
                        role: true
                    }
                }
            }
        });
    }
    async findPendingByCompany(companyId) {
        return await prisma.companyAccessRequest.findMany({
            where: {
                targetCompanyId: companyId,
                status: CompanyAccessRequestStatus.PENDING
            },
            include: {
                requester: {
                    select: {
                        id: true,
                        firstName: true,
                        lastName: true,
                        email: true,
                        role: true
                    }
                }
            },
            orderBy: { requestedAt: 'asc' }
        });
    }
    async hasApprovedAccess(userId, companyId) {
        const count = await prisma.companyAccessRequest.count({
            where: {
                requesterId: userId,
                targetCompanyId: companyId,
                status: CompanyAccessRequestStatus.APPROVED
            }
        });
        return count > 0;
    }
}
export default new CompanyAccessRequestRepository();
//# sourceMappingURL=companyAccessRequest.repository.js.map