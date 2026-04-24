import { z } from 'zod';
import { UserRole } from '../../types';

// For Org-centric: POST /organizations/:id/members
export const createMembershipSchema = z.object({
    body: z.object({
        userId: z.string().uuid(),
        role: z.nativeEnum(UserRole).default(UserRole.MEMBER),
    }),
});

// For Org-centric: PATCH /organizations/:id/members/:userId
export const updateMembershipSchema = z.object({
    body: z.object({
        role: z.nativeEnum(UserRole),
    }),
});
