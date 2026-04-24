import { z } from 'zod';

export const createUserSchema = z.object({
    body: z.object({
        name: z.string().min(2),
        email: z.string().email(),
    }),
});

export const updateUserSchema = z.object({
    params: z.object({
        id: z.string().uuid(),
    }),
    body: z.object({
        name: z.string().min(2).optional(),
        email: z.string().email().optional(),
    }),
});
