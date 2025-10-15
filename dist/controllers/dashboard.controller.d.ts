import type { Request, Response } from 'express';
declare class DashboardController {
    getSuperAdminStats(req: Request, res: Response): Promise<void>;
    getSuperAdminMonthlyStats(req: Request, res: Response): Promise<void>;
    getSuperAdminPaymentMethodsDistribution(req: Request, res: Response): Promise<void>;
    getAdminStats(req: Request, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
    getCaissierStats(req: Request, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
    getEmployeeStats(req: Request, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
    getKPIs(req: Request, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
    getSalaryChart(req: Request, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
    getFilteredEmployees(req: Request, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
    getEmployeeContractTypeDistribution(req: Request, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
    getEmployeePositionDistribution(req: Request, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
    getPaymentMethodsDistribution(req: Request, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
    getPaymentStatusSummary(req: Request, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
    getRecentPayments(req: Request, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
    getAttendanceSummary(req: Request, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
}
declare const _default: DashboardController;
export default _default;
//# sourceMappingURL=dashboard.controller.d.ts.map