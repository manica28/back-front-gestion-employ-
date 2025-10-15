import express from 'express';
import dashboardController from '../controllers/dashboard.controller.js';
import { authMiddleware } from '../middlewares/auth.middleware';
import { requireSuperAdmin, requireAdmin, requireCaissier } from '../middlewares/authorization.middleware';
const router = express.Router();
// Dashboard SUPER_ADMIN
router.get('/super-admin/stats', authMiddleware, requireSuperAdmin, dashboardController.getSuperAdminStats);
router.get('/super-admin/monthly', authMiddleware, requireSuperAdmin, dashboardController.getSuperAdminMonthlyStats);
router.get('/super-admin/payment-methods-distribution', authMiddleware, requireSuperAdmin, dashboardController.getSuperAdminPaymentMethodsDistribution);
// Dashboard ADMIN
router.get('/admin/stats', authMiddleware, requireAdmin, dashboardController.getAdminStats);
router.get('/admin/salary-chart', authMiddleware, requireAdmin, dashboardController.getSalaryChart);
router.get('/admin/employees', authMiddleware, requireAdmin, dashboardController.getFilteredEmployees);
router.get('/admin/employee-contract-distribution', authMiddleware, requireAdmin, dashboardController.getEmployeeContractTypeDistribution);
router.get('/admin/employee-position-distribution', authMiddleware, requireAdmin, dashboardController.getEmployeePositionDistribution);
router.get('/admin/payment-methods-distribution', authMiddleware, requireAdmin, dashboardController.getPaymentMethodsDistribution);
router.get('/admin/payment-status-summary', authMiddleware, requireAdmin, dashboardController.getPaymentStatusSummary);
router.get('/admin/recent-payments', authMiddleware, requireAdmin, dashboardController.getRecentPayments);
router.get('/admin/attendance-summary', authMiddleware, requireAdmin, dashboardController.getAttendanceSummary);
// Dashboard CAISSIER
router.get('/caissier/stats', authMiddleware, requireCaissier, dashboardController.getCaissierStats);
// Dashboard EMPLOYEE (pas encore implémenté côté frontend)
router.get('/employee/stats', authMiddleware, dashboardController.getEmployeeStats);
// Routes de compatibilité (anciennes)
router.get('/:companyId/kpis', authMiddleware, dashboardController.getKPIs);
router.get('/:companyId/salary-chart', authMiddleware, dashboardController.getSalaryChart);
router.get('/:companyId/employees', authMiddleware, dashboardController.getFilteredEmployees);
export default router;
//# sourceMappingURL=dashboard.routes.js.map