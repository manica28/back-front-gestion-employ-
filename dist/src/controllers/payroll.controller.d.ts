import type { Request, Response } from 'express';
declare class PayrollController {
    createCycle(req: Request, res: Response): Promise<void>;
    getCycles(req: Request, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
    generatePayslips(req: Request, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
    getPayslipsByEmployee(req: Request, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
    approvePayslip(req: Request, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
    createPayment(req: Request, res: Response): Promise<void>;
}
declare const _default: PayrollController;
export default _default;
//# sourceMappingURL=payroll.controller.d.ts.map