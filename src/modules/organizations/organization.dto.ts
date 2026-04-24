import { z } from 'zod';

export const createOrgSchema = z.object({
    body: z.object({
        name: z.string().min(2),
    }),
});

export const updateOrgSchema = z.object({
    params: z.object({
        id: z.string().uuid(),
    }),
    body: z.object({
        name: z.string().min(2).optional(),
    }),
});
