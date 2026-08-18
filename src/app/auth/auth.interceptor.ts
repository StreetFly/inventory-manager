import { inject } from '@angular/core';
import { HttpInterceptorFn } from '@angular/common/http';
import { AuthService } from './auth.service';

export const authInterceptor: HttpInterceptorFn = (
    request,
    next
) => {
    const authService = inject(AuthService);
    const token = authService.getToken();

    const isLocalApi =
        request.url.startsWith(
            'http://localhost:3000/api/'
        );

    if (!token || !isLocalApi) {
        return next(request);
    }

    const authenticatedRequest =
        request.clone({
            setHeaders: {
                Authorization:
                    `Bearer ${token}`
            }
        });

    return next(authenticatedRequest);
};