import { db } from '../../db';
import { memberships, users, organizations } from '../../db/schema';
import { eq, and } from 'drizzle-orm';
import { UserRole } from '../../types';

export class MembershipService {
    async addMember(data: { userId: string; organizationId: string; role: UserRole }) {
        const result = await db.insert(memberships).values({
            userId: data.userId,
            organizationId: data.organizationId,
            role: data.role as any, // Cast to any because of Drizzle enum typing
        }).returning().execute();
        return result[0];
    }

    async updateRole(userId: string, organizationId: string, role: UserRole) {
        const result = await db.update(memberships)
            .set({ role: role as any })
            .where(and(eq(memberships.userId, userId), eq(memberships.organizationId, organizationId)))
            .returning().execute();
        return result[0];
    }

    async removeMember(userId: string, organizationId: string) {
        return await db.delete(memberships)
            .where(and(eq(memberships.userId, userId), eq(memberships.organizationId, organizationId)))
            .execute();
    }

    async getUserOrganizations(userId: string) {
        return await db.select({
            id: organizations.id,
            name: organizations.name,
            slug: organizations.slug,
            role: memberships.role,
        })
            .from(memberships)
            .innerJoin(organizations, eq(memberships.organizationId, organizations.id))
            .where(eq(memberships.userId, userId))
            .execute();
    }
}
