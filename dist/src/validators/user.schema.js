import { z } from 'zod';
export const createUserSchema = z.object({
    email: z.string().email(),
    password: z.string().min(6),
    firstName: z.string(),
    lastName: z.string(),
    role: z.enum(['SUPER_ADMIN', 'ADMIN', 'CAISSIER']),
    companyId: z.string().optional(),
});
export const loginSchema = z.object({
    email: z.string().email(),
    password: z.string(),
});
export const updateUserSchema = z.object({
    firstName: z.string().optional(),
    lastName: z.string().optional(),
    password: z.string().min(6).optional(),
});
//# sourceMappingURL=user.schema.js.map