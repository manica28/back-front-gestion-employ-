import express from 'express';
import companyController from '../controllers/company.controller';
import employeeController from '../controllers/employee.controller';
import { authMiddleware } from '../middlewares/auth.middleware';
import { authorizationMiddleware } from '../middlewares/authorization.middleware';
import { uploadLogoEntreprise, handleUploadError } from '../middlewares/upload.middleware';
import { Role } from '../types/enums/enumerations';
import payrollRoutes from './payroll.routes';
const router = express.Router();
// Routes pour les entreprises
router.post('/', authMiddleware, authorizationMiddleware([Role.SUPER_ADMIN]), companyController.create);
router.get('/', authMiddleware, authorizationMiddleware([Role.SUPER_ADMIN]), companyController.getAll);
router.get('/access-request/companies', authMiddleware, authorizationMiddleware([Role.ADMIN]), companyController.getAllForAccessRequest);
router.get('/:id', authMiddleware, companyController.getById);
router.put('/:id', authMiddleware, authorizationMiddleware([Role.SUPER_ADMIN]), companyController.update);
router.delete('/:id', authMiddleware, authorizationMiddleware([Role.SUPER_ADMIN]), companyController.delete);
router.post('/:id/logo', authMiddleware, authorizationMiddleware([Role.SUPER_ADMIN, Role.ADMIN]), uploadLogoEntreprise, handleUploadError, companyController.uploadLogo);
// Routes nested pour les utilisateurs d'une entreprise
router.post('/:companyId/users', authMiddleware, authorizationMiddleware([Role.SUPER_ADMIN, Role.ADMIN]), companyController.createUser);
router.get('/:companyId/users', authMiddleware, authorizationMiddleware([Role.SUPER_ADMIN, Role.ADMIN]), companyController.getCompanyUsers);
// Route pour récupérer tous les employés (Super Admin uniquement)
router.get('/employees/all', authMiddleware, authorizationMiddleware([Role.SUPER_ADMIN]), companyController.getAllEmployees);
// Routes nested pour les employés d'une entreprise
router.post('/:companyId/employees', authMiddleware, authorizationMiddleware([Role.SUPER_ADMIN, Role.ADMIN]), employeeController.create);
router.get('/:companyId/employees', authMiddleware, authorizationMiddleware([Role.ADMIN, Role.CAISSIER]), employeeController.getAll);
router.get('/:companyId/employees/:employeeId', authMiddleware, employeeController.getById);
router.put('/:companyId/employees/:employeeId', authMiddleware, authorizationMiddleware([Role.ADMIN]), employeeController.update);
router.delete('/:companyId/employees/:employeeId', authMiddleware, authorizationMiddleware([Role.ADMIN]), employeeController.delete);
router.use('/', payrollRoutes);
export default router;
//# sourceMappingURL=company.routes.js.map