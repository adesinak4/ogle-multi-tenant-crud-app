import { db } from '../../db';
import { organizations, memberships } from '../../db/schema';
import { eq } from 'drizzle-orm';
import { slugify } from '../../utils/slug';

export class OrganizationService {
    async getAll() {
        return await db.select().from(organizations).execute();
    }

    async getById(id: string) {
        const org = await db.query.organizations.findFirst({
            where: eq(organizations.id, id),
            with: {
                memberships: {
                    with: {
                        user: true
                    }
                }
            }
        });

        if (!org) return null;

        const members = (org.memberships || []).map(m => ({
            id: m.user.id,
            name: m.user.name,
            email: m.user.email,
            role: m.role
        }));

        return {
            id: org.id,
            name: org.name,
            slug: org.slug,
            createdAt: org.createdAt,
            updatedAt: org.updatedAt,
            members
        };
    }

    async create(data: { name: string }) {
        const finalSlug = slugify(data.name);
        const result = await db.insert(organizations).values({
            name: data.name,
            slug: finalSlug,
        }).returning().execute();
        return result[0];
    }

    async update(id: string, data: { name: string }) {
        const finalSlug = slugify(data.name);
        const result = await db.update(organizations).set({ name: data.name, slug: finalSlug }).where(eq(organizations.id, id)).returning().execute();
        return result[0];
    }

    async delete(id: string) {
        return await db.delete(organizations).where(eq(organizations.id, id)).execute();
    }

    async getMembers(orgId: string) {
        return await db.select().from(memberships).where(eq(memberships.organizationId, orgId)).execute();
    }
}
