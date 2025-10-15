import { Role } from "../types/enums/enumerations";
// Middleware pour vérifier les rôles spécifiques
export const requireRole = (roles) => (req, res, next) => {
    const user = req.user;
    if (!user || !roles.includes(user.role)) {
        return res.status(403).json({ message: "Accès refusé: Rôle insuffisant" });
    }
    next();
};
export const requireSuperAdmin = requireRole([Role.SUPER_ADMIN]);
export const requireAdmin = requireRole([Role.ADMIN]);
export const requireCaissier = requireRole([Role.CAISSIER]);
export const authorizationMiddleware = (allowedRoles) => async (req, res, next) => {
    try {
        const user = req.user;
        if (!user || !user.id) {
            return res.status(401).json({ message: "Token invalide" });
        }
        const userRole = user.role;
        // Vérifier si le rôle de l'utilisateur est autorisé
        if (!allowedRoles.includes(userRole)) {
            return res.status(403).json({ message: "Accès refusé: Rôle non autorisé" });
        }
        // Pour ADMIN et CAISSIER, vérifier qu'ils ont une entreprise assignée
        if ((userRole === Role.ADMIN || userRole === Role.CAISSIER) && !user.companyId) {
            return res.status(403).json({ message: "Accès refusé: Utilisateur sans entreprise assignée" });
        }
        console.log(`Accès granted: ${userRole}`);
        return next();
    }
    catch (error) {
        console.error(' Authorization middleware error:', error);
        return res.status(500).json({ message: "Erreur serveur" });
    }
};
//# sourceMappingURL=authorization.middleware.js.map