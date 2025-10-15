import type { Request, Response } from 'express';
declare class CompanyAccessRequestController {
    createRequest(req: Request, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
    getOutgoingRequests(req: Request, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
    getIncomingRequests(req: Request, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
    updateRequest(req: Request, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
    getRequestById(req: Request, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
    getCompaniesForAccessRequest(req: Request, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
}
declare const _default: CompanyAccessRequestController;
export default _default;
//# sourceMappingURL=companyAccessRequest.controller.d.ts.map