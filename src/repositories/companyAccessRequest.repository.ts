import prisma from '../prisma/client';
import { CompanyAccessRequestStatus } from '../generated/prisma/client';

class CompanyAccessRequestRepository {
  async create(data: {
    requesterId: string;
    targetCompanyId: string;
    message?: string;
  }) {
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

  async findById(id: string) {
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

  async findByRequester(requesterId: string, page: number = 1, limit: number = 10) {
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

  async findIncomingByCompany(companyId: string, page: number = 1, limit: number = 10) {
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

  async updateStatus(id: string, status: CompanyAccessRequestStatus, responderId: string, message?: string) {
    const data: any = {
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

  async findPendingByCompany(companyId: string) {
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

  async hasApprovedAccess(userId: string, companyId: string) {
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