import { Request, Response, NextFunction } from 'express';
import { OrganizationService } from './organization.service';
import { MembershipService } from '../memberships/membership.service';
import { ApiResponse } from '../../types';

const orgService = new OrganizationService();
const membershipService = new MembershipService();

export class OrganizationController {
    async getAll(req: Request, res: Response, next: NextFunction) {
        try {
            const data = await orgService.getAll();
            res.json({ success: true, data, message: 'Organizations retrieved successfully' } as ApiResponse);
        } catch (error) {
            next(error);
        }
    }

    async getOne(req: Request, res: Response, next: NextFunction) {
        try {
            const data = await orgService.getById(req.params.id as string);
            if (!data) return res.status(404).json({ success: false, data: null, message: 'Organization not found' });
            res.json({ success: true, data, message: 'Organization retrieved successfully' } as ApiResponse);
        } catch (error) {
            next(error);
        }
    }

    async create(req: Request, res: Response, next: NextFunction) {
        try {
            const data = await orgService.create(req.body);
            res.status(201).json({ success: true, data, message: 'Organization created successfully' } as ApiResponse);
        } catch (error) {
            next(error);
        }
    }

    async update(req: Request, res: Response, next: NextFunction) {
        try {
            const data = await orgService.update(req.params.id as string, req.body);
            res.json({ success: true, data, message: 'Organization updated successfully' } as ApiResponse);
        } catch (error) {
            next(error);
        }
    }

    async delete(req: Request, res: Response, next: NextFunction) {
        try {
            await orgService.delete(req.params.id as string);
            res.json({ success: true, data: null, message: 'Organization deleted successfully' } as ApiResponse);
        } catch (error) {
            next(error);
        }
    }

    // Membership Operations (Org-centric)
    async addMember(req: Request, res: Response, next: NextFunction) {
        try {
            const data = await membershipService.addMember({
                ...req.body,
                organizationId: req.params.id as string
            });
            res.status(201).json({ success: true, data, message: 'Member added to organization' } as ApiResponse);
        } catch (error) {
            next(error);
        }
    }

    async updateMember(req: Request, res: Response, next: NextFunction) {
        try {
            const data = await membershipService.updateRole(req.params.userId as string, req.params.id as string, req.body.role);
            res.json({ success: true, data, message: 'Member role updated' } as ApiResponse);
        } catch (error) {
            next(error);
        }
    }

    async removeMember(req: Request, res: Response, next: NextFunction) {
        try {
            await membershipService.removeMember(req.params.userId as string, req.params.id as string);
            res.json({ success: true, data: null, message: 'Member removed from organization' } as ApiResponse);
        } catch (error) {
            next(error);
        }
    }
}
