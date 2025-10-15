import express from 'express';
import companyController from '../controllers/company.controller';
import { authMiddleware } from '../middlewares/auth.middleware';
import { authorizationMiddleware } from '../middlewares/authorization.middleware';
import { Role } from '../types/enums/enumerations';
const router = express.Router();
router.post('/', authMiddleware, authorizationMiddleware([Role.SUPER_ADMIN]), companyController.create);
router.get('/', authMiddleware, authorizationMiddleware([Role.SUPER_ADMIN]), companyController.getAll);
router.get('/:id', authMiddleware, companyController.getById);
router.put('/:id', authMiddleware, authorizationMiddleware([Role.SUPER_ADMIN]), companyController.update);
router.delete('/:id', authMiddleware, authorizationMiddleware([Role.SUPER_ADMIN]), companyController.delete);
export default router;
//# sourceMappingURL=company.routes.js.map