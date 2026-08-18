import { inject, Service } from '@angular/core';
import { LoginRequest, RegisterRequest, TokenPayload } from './auth.model';
import { MockApiService } from './mock-api.service';

@Service()
export class AuthService {
    private readonly mockAuthApi =
        inject(MockApiService);

    private readonly tokenKey =
        'inventory_token';

    register(request: RegisterRequest): boolean {
        return this.mockAuthApi.register(request);
    }

    login(request: LoginRequest): boolean {
        const token =
            this.mockAuthApi.login(request);

        if (!token) {
            return false;
        }

        localStorage.setItem(
            this.tokenKey,
            token
        );

        return true;
    }

    logout(): void {
        localStorage.removeItem(
            this.tokenKey
        );
    }

    getToken(): string | null {
        return localStorage.getItem(
            this.tokenKey
        );
    }

    isLoggedIn(): boolean {
        const payload = this.getTokenPayload();

        if (!payload) {
            return false;
        }

        return payload.exp > Date.now();
    }

    getRoles(): string[] {
        const payload = this.getTokenPayload();

        return payload?.roles ?? [];
    }

    isAdmin(): boolean {
        return this.getRoles().includes('admin');
    }

    private getTokenPayload(): TokenPayload | null {
        const token = this.getToken();

        if (!token) {
            return null;
        }

        try {
            const payload = token.split('.')[1];

            if (!payload) {
                return null;
            }

            return JSON.parse(
                atob(payload)
            ) as TokenPayload;
        } catch {
            return null;
        }
    }
}