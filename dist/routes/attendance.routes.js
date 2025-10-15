import express from 'express';
import attendanceController from '../controllers/attendance.controller.js';
import { authMiddleware } from '../middlewares/auth.middleware';
import { authorizationMiddleware } from '../middlewares/authorization.middleware';
import { Role } from '../types/enums/enumerations';
const router = express.Router();
// Routes pour les pointages
router.post('/', authMiddleware, attendanceController.create);
router.post('/mark', authMiddleware, attendanceController.mark);
router.post('/checkin', authMiddleware, attendanceController.checkIn);
router.post('/checkout', authMiddleware, attendanceController.checkOut);
router.get('/employee/:employeeId', authMiddleware, attendanceController.getByEmployee);
router.get('/company/:companyId', authMiddleware, authorizationMiddleware([Role.ADMIN, Role.CAISSIER]), attendanceController.getByCompany);
router.put('/:id', authMiddleware, attendanceController.update);
router.delete('/:id', authMiddleware, attendanceController.delete);
export default router;
//# sourceMappingURL=attendance.routes.js.map