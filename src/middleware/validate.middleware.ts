import { Request, Response, NextFunction } from 'express';
import { z, ZodObject } from 'zod';
import { ApiResponse } from '../types';

export const validateRequest = (schema: ZodObject) => {
    return async (req: Request, res: Response, next: NextFunction) => {
        try {
            await schema.parseAsync({
                body: req.body,
                query: req.query,
                params: req.params,
            });
            return next();
        } catch (error) {
            if (error instanceof z.ZodError) {
                return res.status(400).json({
                    success: false,
                    data: null,
                    message: error.issues.map((e: z.ZodIssue) => e.message).join(', ')
                } as ApiResponse);
            }
            return next(error);
        }
    };
};
