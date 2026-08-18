export interface User {
    id: number;
    email: string;
    passwordHash: string;
    roles: string[];
}

export interface LoginRequest {
    email: string;
    password: string;
}

export interface RegisterRequest {
    email: string;
    password: string;
}

export interface TokenPayload {
    userId: number;
    email: string;
    roles: string[];
    exp: number;
}