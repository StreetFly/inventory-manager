import { Service } from '@angular/core';
import { LoginRequest, RegisterRequest, TokenPayload, User } from './auth.model';

@Service()
export class MockApiService {
    private users: User[] = [
        {
            id: 1,
            email: 'admin@example.com',
            passwordHash: this.hashPassword('Password123'),
            roles: ['admin', 'user']
        }
    ];

    register(request: RegisterRequest): boolean {
        const existingUser = this.users.find(
            user => user.email === request.email
        );

        if (existingUser) {
            return false;
        }

        const user: User = {
            id: this.users.length + 1,
            email: request.email,
            passwordHash: this.hashPassword(
                request.password
            ),
            roles: ['user']
        };

        this.users.push(user);

        return true;
    }

    login(request: LoginRequest): string | null {
        const passwordHash =
            this.hashPassword(request.password);

        const user = this.users.find(
            user =>
                user.email === request.email &&
                user.passwordHash === passwordHash
        );

        if (!user) {
            return null;
        }

        return this.createToken(user);
    }

    private hashPassword(password: string): string {
        let hash = 0;

        for (let i = 0; i < password.length; i++) {
            hash =
                (hash << 5) -
                hash +
                password.charCodeAt(i);

            hash |= 0;
        }

        return hash.toString();
    }

    private createToken(user: User): string {
        const header = {
            alg: 'mock',
            typ: 'JWT'
        };

        const payload: TokenPayload = {
            userId: user.id,
            email: user.email,
            roles: user.roles,
            exp: Date.now() + 15 * 60 * 1000
        };

        return [
            btoa(JSON.stringify(header)),
            btoa(JSON.stringify(payload)),
            'mock-signature'
        ].join('.');
    }
}