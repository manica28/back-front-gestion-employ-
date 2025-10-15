import type { Request, Response } from 'express';
declare class PayrollController {
    createCycle(req: Request, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
    getCycles(req: Request, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
    generatePayslips(req: Request, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
    generatePayslipsForPayRun(req: Request, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
    getPayslipsByEmployee(req: Request, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
    approvePayslip(req: Request, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
    createPayment(req: Request, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
    getCompanyPayments(req: Request, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
    approvePayRun(req: Request, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
    closePayRun(req: Request, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
    getPayRunPayslips(req: Request, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
    exportPayRunPayslips(req: Request, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
    downloadReceipt(req: Request, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
    getCompanyPayslips(req: Request, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
    calculateEmployeeSalary(req: Request, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
}
declare const _default: PayrollController;
export default _default;
//# sourceMappingURL=payroll.controller.d.ts.map