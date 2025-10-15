import express from 'express';
import payrollController from '../controllers/payroll.controller.js';
import { authMiddleware } from '../middlewares/auth.middleware';
const router = express.Router();
router.post('/cycles', authMiddleware, payrollController.createCycle);
router.get('/cycles/:companyId', authMiddleware, payrollController.getCycles);
router.post('/payslips/:cycleId', authMiddleware, payrollController.generatePayslips);
router.get('/payslips/:employeeId', authMiddleware, payrollController.getPayslipsByEmployee);
router.put('/payslips/:id/approve', authMiddleware, payrollController.approvePayslip);
router.post('/payments', authMiddleware, payrollController.createPayment);
export default router;
//# sourceMappingURL=payroll.routes.js.map