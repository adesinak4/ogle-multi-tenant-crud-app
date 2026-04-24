import { db } from '../../db';
import { users } from '../../db/schema';
import { eq } from 'drizzle-orm';

export class UserService {
    async getAllUsers() {
        return await db.select().from(users).execute();
    }

    async getUserById(id: string) {
        const user = await db.query.users.findFirst({
            where: eq(users.id, id),
            with: {
                memberships: {
                    with: {
                        organization: true
                    }
                }
            }
        });

        if (!user) return null;

        // Manually flatten the structure
        const organizations = (user.memberships || []).map(m => ({
            id: m.organization.id,
            name: m.organization.name,
            slug: m.organization.slug,
            role: m.role
        }));

        const result = {
            id: user.id,
            name: user.name,
            email: user.email,
            createdAt: user.createdAt,
            updatedAt: user.updatedAt,
            organizations
        };

        console.log(`[UserService] Returning flattened user: ${user.name} with ${organizations.length} orgs`);
        return result;
    }

    async createUser(data: { name: string; email: string }) {
        const result = await db.insert(users).values(data).returning().execute();
        return result[0];
    }

    async updateUser(id: string, data: Partial<{ name: string; email: string }>) {
        const result = await db.update(users).set(data).where(eq(users.id, id)).returning().execute();
        return result[0];
    }

    async deleteUser(id: string) {
        return await db.delete(users).where(eq(users.id, id)).execute();
    }
}
