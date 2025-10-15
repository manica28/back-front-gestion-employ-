import { z } from 'zod';
import { ContractType } from '../types/enums/enumerations';
export const createEmployeeSchema = z.object({
    firstName: z.string().min(1),
    lastName: z.string().min(1),
    email: z.string().email().optional(),
    phone: z.string().optional(),
    address: z.string().optional(),
    position: z.string().min(1),
    contractType: z.nativeEnum(ContractType),
    salary: z.number().positive(),
    companyId: z.string(),
});
export const updateEmployeeSchema = z.object({
    firstName: z.string().min(1).optional(),
    lastName: z.string().min(1).optional(),
    email: z.string().email().optional(),
    phone: z.string().optional(),
    address: z.string().optional(),
    position: z.string().min(1).optional(),
    contractType: z.nativeEnum(ContractType).optional(),
    salary: z.number().positive().optional(),
    isActive: z.boolean().optional(),
});
//# sourceMappingURL=employee.schema.js.map