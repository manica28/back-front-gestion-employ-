import express from 'express';
import payrollController from '../controllers/payroll.controller.js';
import { authMiddleware } from '../middlewares/auth.middleware';
import { authorizationMiddleware } from '../middlewares/authorization.middleware';
import { Role } from '../types/enums/enumerations';
const router = express.Router();
// Company-specific routes
router.post('/:companyId/payruns', authMiddleware, authorizationMiddleware([Role.ADMIN]), payrollController.createCycle);
router.get('/:companyId/payruns', authMiddleware, payrollController.getCycles);
router.post('/:companyId/payruns/:payRunId/generate-payslips', authMiddleware, authorizationMiddleware([Role.ADMIN]), payrollController.generatePayslipsForPayRun);
router.post('/:companyId/payruns/:payRunId/approve', authMiddleware, authorizationMiddleware([Role.ADMIN]), payrollController.approvePayRun);
router.post('/:companyId/payruns/:payRunId/close', authMiddleware, authorizationMiddleware([Role.ADMIN]), payrollController.closePayRun);
router.get('/:companyId/payruns/:payRunId/payslips', authMiddleware, payrollController.getPayRunPayslips);
router.post('/:companyId/payruns/:payRunId/payslips/export', authMiddleware, payrollController.exportPayRunPayslips);
router.get('/:companyId/payslips', authMiddleware, authorizationMiddleware([Role.ADMIN, Role.CAISSIER]), payrollController.getCompanyPayslips);
router.post('/:companyId/payslips/:payslipId/payments', authMiddleware, authorizationMiddleware([Role.CAISSIER]), payrollController.createPayment);
router.get('/:companyId/payments', authMiddleware, authorizationMiddleware([Role.ADMIN, Role.CAISSIER]), payrollController.getCompanyPayments);
router.get('/:companyId/payments/:paymentId/receipt', authMiddleware, payrollController.downloadReceipt);
// Route pour calculer dynamiquement le salaire d'un employé
router.get('/:companyId/employees/:employeeId/salary-calculation', authMiddleware, authorizationMiddleware([Role.ADMIN, Role.CAISSIER]), payrollController.calculateEmployeeSalary);
// Legacy routes (keeping for backward compatibility)
router.post('/cycles', authMiddleware, payrollController.createCycle);
router.get('/cycles/:companyId', authMiddleware, payrollController.getCycles);
router.post('/payslips/:cycleId', authMiddleware, payrollController.generatePayslips);
router.get('/payslips/:employeeId', authMiddleware, payrollController.getPayslipsByEmployee);
router.put('/payslips/:id/approve', authMiddleware, payrollController.approvePayslip);
router.post('/payments', authMiddleware, payrollController.createPayment);
export default router;
//# sourceMappingURL=payroll.routes.js.map