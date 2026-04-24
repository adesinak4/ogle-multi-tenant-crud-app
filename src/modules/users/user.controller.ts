import { Request, Response, NextFunction } from 'express';
import { UserService } from './user.service';
import { MembershipService } from '../memberships/membership.service';
import { ApiResponse } from '../../types';

const userService = new UserService();
const membershipService = new MembershipService();

export class UserController {
    async getAll(req: Request, res: Response, next: NextFunction) {
        try {
            const data = await userService.getAllUsers();
            res.json({ success: true, data, message: 'Users retrieved successfully' } as ApiResponse);
        } catch (error) {
            next(error);
        }
    }

    async getOne(req: Request, res: Response, next: NextFunction) {
        try {
            const data = await userService.getUserById(req.params.id as string);
            if (!data) return res.status(404).json({ success: false, data: null, message: 'User not found' });
            res.json({ success: true, data, message: 'User retrieved successfully' } as ApiResponse);
        } catch (error) {
            next(error);
        }
    }

    async create(req: Request, res: Response, next: NextFunction) {
        try {
            const data = await userService.createUser(req.body);
            res.status(201).json({ success: true, data, message: 'User created successfully' } as ApiResponse);
        } catch (error) {
            next(error);
        }
    }

    async update(req: Request, res: Response, next: NextFunction) {
        try {
            const data = await userService.updateUser(req.params.id as string, req.body);
            res.json({ success: true, data, message: 'User updated successfully' } as ApiResponse);
        } catch (error) {
            next(error);
        }
    }

    async delete(req: Request, res: Response, next: NextFunction) {
        try {
            await userService.deleteUser(req.params.id as string);
            res.json({ success: true, data: null, message: 'User deleted successfully' } as ApiResponse);
        } catch (error) {
            next(error);
        }
    }

}
