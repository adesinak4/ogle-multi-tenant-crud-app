export enum UserRole {
    OWNER = 'OWNER',
    ADMIN = 'ADMIN',
    MEMBER = 'MEMBER',
}

export interface ApiResponse<T = any> {
    success: boolean;
    data: T | null;
    message: string | null;
}
