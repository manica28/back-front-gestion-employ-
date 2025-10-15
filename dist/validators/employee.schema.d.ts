import { z } from 'zod';
import { ContractType } from '../types/enums/enumerations';
export declare const createEmployeeSchema: z.ZodObject<{
    firstName: z.ZodString;
    lastName: z.ZodString;
    email: z.ZodOptional<z.ZodString>;
    phone: z.ZodOptional<z.ZodString>;
    address: z.ZodOptional<z.ZodString>;
    position: z.ZodString;
    contractType: z.ZodEnum<typeof ContractType>;
    salary: z.ZodNumber;
    companyId: z.ZodString;
}, z.core.$strip>;
export declare const updateEmployeeSchema: z.ZodObject<{
    firstName: z.ZodOptional<z.ZodString>;
    lastName: z.ZodOptional<z.ZodString>;
    email: z.ZodOptional<z.ZodString>;
    phone: z.ZodOptional<z.ZodString>;
    address: z.ZodOptional<z.ZodString>;
    position: z.ZodOptional<z.ZodString>;
    contractType: z.ZodOptional<z.ZodEnum<typeof ContractType>>;
    salary: z.ZodOptional<z.ZodNumber>;
    isActive: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>;
//# sourceMappingURL=employee.schema.d.ts.map