import type { Request, Response, NextFunction } from "express";
import { Role } from "../types/enums/enumerations";
import companyAccessRequestRepository from "../repositories/companyAccessRequest.repository";

// Helper function to check if user has approved access to a company
const hasApprovedCompanyAccess = async (userId: string, companyId: string): Promise<boolean> => {
  return await companyAccessRequestRepository.hasApprovedAccess(userId, companyId);
};

// Middleware pour vérifier les rôles spécifiques
export const requireRole = (roles: Role[]) => (req: Request, res: Response, next: NextFunction) => {
  const user = (req as any).user;
  if (!user || !roles.includes(user.role)) {
    return res.status(403).json({ message: "Accès refusé: Rôle insuffisant" });
  }
  next();
};

export const requireSuperAdmin = requireRole([Role.SUPER_ADMIN]);
export const requireAdmin = requireRole([Role.ADMIN]);
export const requireCaissier = requireRole([Role.CAISSIER]);

export const authorizationMiddleware = (allowedRoles: Role[]) => async (req: Request, res: Response, next: NextFunction) => {
    try {
        console.log('Authorization middleware - checking roles:', allowedRoles);
        const user = (req as any).user;
        console.log('Authorization middleware - user:', user);

        if (!user || !user.id) {
            console.log('Authorization middleware - no user or user.id');
            return res.status(401).json({ message: "Token invalide" });
        }

        const userRole = user.role as Role;
        console.log('DEBUG: Authorization middleware - userRole:', userRole, 'allowedRoles:', allowedRoles);

        // Vérifier si le rôle de l'utilisateur est autorisé
        if (!allowedRoles.includes(userRole)) {
            console.log('Authorization middleware - role not allowed');
            return res.status(403).json({ message: "Accès refusé: Rôle non autorisé" });
        }

        // Pour ADMIN et CAISSIER, vérifier l'accès à l'entreprise
        if (userRole === Role.ADMIN || userRole === Role.CAISSIER) {
            const companyId = req.params.companyId;
            if (companyId) {
                // Vérifier l'accès à l'entreprise spécifique
                const hasDirectAccess = user.companyId === companyId;
                const hasApprovedAccess = await hasApprovedCompanyAccess(user.id, companyId);
                if (!hasDirectAccess && !hasApprovedAccess) {
                    console.log('Authorization middleware - no access to company');
                    return res.status(403).json({ message: "Accès refusé: Pas d'accès à cette entreprise" });
                }
            } else if (!user.companyId) {
                // Si pas de companyId dans params, vérifier qu'ils ont une entreprise assignée
                console.log('Authorization middleware - no companyId for user');
                return res.status(403).json({ message: "Accès refusé: Utilisateur sans entreprise assignée" });
            }
        }

        console.log(`Accès granted: ${userRole}`);
        return next();

    } catch (error) {
        console.error(' Authorization middleware error:', error);
        return res.status(500).json({ message: "Erreur serveur" });
    }
}