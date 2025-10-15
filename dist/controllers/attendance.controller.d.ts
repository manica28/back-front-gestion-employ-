import type { Request, Response } from 'express';
declare class AttendanceController {
    create(req: Request, res: Response): Promise<void>;
    getByEmployee(req: Request, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
    getByCompany(req: Request, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
    update(req: Request, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
    delete(req: Request, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
    mark(req: Request, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
    checkIn(req: Request, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
    checkOut(req: Request, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
}
declare const _default: AttendanceController;
export default _default;
//# sourceMappingURL=attendance.controller.d.ts.map