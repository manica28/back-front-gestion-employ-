import type { Request, Response } from 'express';
declare class CompanyController {
    create(req: Request, res: Response): Promise<void>;
    getAll(req: Request, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
    getAllForAccessRequest(req: Request, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
    getById(req: Request, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
    update(req: Request, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
    delete(req: Request, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
    uploadLogo(req: Request, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
    createUser(req: Request, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
    getCompanyUsers(req: Request, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
    getAllEmployees(req: Request, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
}
declare const _default: CompanyController;
export default _default;
//# sourceMappingURL=company.controller.d.ts.map