import companyAccessRequestRepository from '../repositories/companyAccessRequest.repository';
import userRepository from '../repositories/user.repository';
import companyRepository from '../repositories/company.repository';
import { CompanyAccessRequestStatus } from '../generated/prisma/client';
import { Role } from '../types/enums/enumerations';
class CompanyAccessRequestService {
    async createRequest(requesterId, targetCompanyId, message) {
        // Validate requester
        const requester = await userRepository.findById(requesterId);
        if (!requester) {
            throw new Error('Utilisateur non trouvé');
        }
        // Check if requester has permission (SUPER_ADMIN, ADMIN or CAISSIER)
        if (requester.role !== Role.SUPER_ADMIN && requester.role !== Role.ADMIN && requester.role !== Role.CAISSIER) {
            throw new Error('Seuls les super administrateurs, administrateurs et caissiers peuvent faire des demandes d\'accès');
        }
        // Validate target company
        const targetCompany = await companyRepository.findById(targetCompanyId);
        if (!targetCompany) {
            throw new Error('Entreprise cible non trouvée');
        }
        // Check if requester is not already in the target company
        if (requester.companyId === targetCompanyId) {
            throw new Error('Vous êtes déjà membre de cette entreprise');
        }
        // Check if there's already a pending request
        const existingRequest = await companyAccessRequestRepository.findPendingByCompany(targetCompanyId);
        const hasPendingRequest = existingRequest.some(req => req.requesterId === requesterId);
        if (hasPendingRequest) {
            throw new Error('Vous avez déjà une demande en attente pour cette entreprise');
        }
        const data = {
            requesterId,
            targetCompanyId
        };
        if (message !== undefined) {
            data.message = message;
        }
        return await companyAccessRequestRepository.create(data);
    }
    async getOutgoingRequests(requesterId, page = 1, limit = 10) {
        // Validate requester
        const requester = await userRepository.findById(requesterId);
        if (!requester) {
            throw new Error('Utilisateur non trouvé');
        }
        return await companyAccessRequestRepository.findByRequester(requesterId, page, limit);
    }
    async getIncomingRequests(companyId, userId, page = 1, limit = 10) {
        // Validate user and check if they are admin of the company
        const user = await userRepository.findById(userId);
        if (!user) {
            throw new Error('Utilisateur non trouvé');
        }
        if (user.role !== Role.ADMIN || user.companyId !== companyId) {
            throw new Error('Seuls les administrateurs de l\'entreprise peuvent voir les demandes entrantes');
        }
        return await companyAccessRequestRepository.findIncomingByCompany(companyId, page, limit);
    }
    async approveRequest(requestId, responderId, message) {
        // Validate responder
        const responder = await userRepository.findById(responderId);
        if (!responder) {
            throw new Error('Utilisateur non trouvé');
        }
        // Get the request
        const request = await companyAccessRequestRepository.findById(requestId);
        if (!request) {
            throw new Error('Demande non trouvée');
        }
        // Check if request is still pending
        if (request.status !== CompanyAccessRequestStatus.PENDING) {
            throw new Error('Cette demande a déjà été traitée');
        }
        // Check if responder is admin of the target company
        if (responder.role !== Role.ADMIN || responder.companyId !== request.targetCompanyId) {
            throw new Error('Seuls les administrateurs de l\'entreprise cible peuvent approuver les demandes');
        }
        // Update user to be part of the company
        await userRepository.update(request.requesterId, {
            companyId: request.targetCompanyId
        });
        return await companyAccessRequestRepository.updateStatus(requestId, CompanyAccessRequestStatus.APPROVED, responderId, message);
    }
    async denyRequest(requestId, responderId, message) {
        // Validate responder
        const responder = await userRepository.findById(responderId);
        if (!responder) {
            throw new Error('Utilisateur non trouvé');
        }
        // Get the request
        const request = await companyAccessRequestRepository.findById(requestId);
        if (!request) {
            throw new Error('Demande non trouvée');
        }
        // Check if request is still pending
        if (request.status !== CompanyAccessRequestStatus.PENDING) {
            throw new Error('Cette demande a déjà été traitée');
        }
        // Check if responder is admin of the target company
        if (responder.role !== Role.ADMIN || responder.companyId !== request.targetCompanyId) {
            throw new Error('Seuls les administrateurs de l\'entreprise cible peuvent refuser les demandes');
        }
        return await companyAccessRequestRepository.updateStatus(requestId, CompanyAccessRequestStatus.DENIED, responderId, message);
    }
    async updateRequest(requestId, responderId, action, message) {
        // Validate action
        if (action !== 'approve' && action !== 'deny') {
            throw new Error('Action invalide. Utilisez "approve" ou "deny"');
        }
        // Validate responder
        const responder = await userRepository.findById(responderId);
        if (!responder) {
            throw new Error('Utilisateur non trouvé');
        }
        // Get the request
        const request = await companyAccessRequestRepository.findById(requestId);
        if (!request) {
            throw new Error('Demande non trouvée');
        }
        // Check if request is still pending
        if (request.status !== CompanyAccessRequestStatus.PENDING) {
            throw new Error('Cette demande a déjà été traitée');
        }
        // Check if responder is admin of the target company
        if (responder.role !== Role.ADMIN || responder.companyId !== request.targetCompanyId) {
            throw new Error('Seuls les administrateurs de l\'entreprise cible peuvent traiter les demandes');
        }
        if (action === 'approve') {
            // Update user to be part of the company
            await userRepository.update(request.requesterId, {
                companyId: request.targetCompanyId
            });
            return await companyAccessRequestRepository.updateStatus(requestId, CompanyAccessRequestStatus.APPROVED, responderId, message);
        }
        else {
            // deny
            return await companyAccessRequestRepository.updateStatus(requestId, CompanyAccessRequestStatus.DENIED, responderId, message);
        }
    }
    async getRequestById(id) {
        const request = await companyAccessRequestRepository.findById(id);
        if (!request) {
            throw new Error('Demande non trouvée');
        }
        return request;
    }
    async getCompaniesForAccessRequest(userId, page = 1, limit = 10) {
        // Validate user
        const user = await userRepository.findById(userId);
        if (!user) {
            throw new Error('Utilisateur non trouvé');
        }
        // Get all active companies except the user's company
        const skip = (page - 1) * limit;
        const prisma = (await import('../prisma/client')).default;
        const whereClause = {
            isActive: true,
            ...(user.companyId && { id: { not: user.companyId } })
        };
        const [companies, total] = await Promise.all([
            prisma.company.findMany({
                where: whereClause,
                include: { users: true, employees: true, payRuns: true },
                skip,
                take: limit,
                orderBy: { createdAt: 'desc' }
            }),
            prisma.company.count({
                where: whereClause
            })
        ]);
        return {
            companies,
            total,
            page,
            limit,
            totalPages: Math.ceil(total / limit)
        };
    }
}
export default new CompanyAccessRequestService();
//# sourceMappingURL=companyAccessRequest.service.js.map