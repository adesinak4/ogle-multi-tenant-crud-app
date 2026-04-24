import { Request, Response, NextFunction } from 'express';
import { ApiResponse } from '../types';

export const errorHandler = (
    error: any,
    req: Request,
    res: Response,
    next: NextFunction
) => {
    console.error(`[Error]: ${error.message}`, error);

    const status = error.status || 500;
    const message = error.message || 'Internal Server Error';

    return res.status(status).json({
        success: false,
        data: null,
        message: message,
    } as ApiResponse);
};
