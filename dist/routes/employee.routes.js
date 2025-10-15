import express from 'express';
import employeeController from '../controllers/employee.controller.js';
import { authMiddleware } from '../middlewares/auth.middleware';
import { authorizationMiddleware } from '../middlewares/authorization.middleware';
import { Role } from '../types/enums/enumerations';
const router = express.Router();
// Routes pour les employés
router.post('/', authMiddleware, authorizationMiddleware([Role.ADMIN]), employeeController.create);
router.get('/:companyId', authMiddleware, employeeController.getAll);
router.get('/detail/:id', authMiddleware, employeeController.getById);
router.put('/:id', authMiddleware, authorizationMiddleware([Role.ADMIN]), employeeController.update);
router.delete('/:id', authMiddleware, authorizationMiddleware([Role.ADMIN]), employeeController.delete);
export default router;
//# sourceMappingURL=employee.routes.js.map