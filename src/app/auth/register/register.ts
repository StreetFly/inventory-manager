import { Component, inject, signal } from '@angular/core';
import { email, form, FormField, minLength, required } from '@angular/forms/signals';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../auth.service';

@Component({
    selector: 'app-register',
    imports: [
        FormField,
        RouterLink
    ],
    templateUrl: './register.html',
    styleUrl: './register.css'
})
export class Register {
    private readonly authService =
        inject(AuthService);

    private readonly router =
        inject(Router);

    errorMessage = signal('');

    registerModel = signal({
        email: '',
        password: ''
    });

    registerForm = form(
        this.registerModel,
        path => {
            required(path.email, {
                message: 'Email is required'
            });

            email(path.email, {
                message: 'Enter a valid email'
            });

            required(path.password, {
                message: 'Password is required'
            });

            minLength(path.password, 6, {
                message: 'Password must be at least 6 characters'
            });
        }
    );

    onSubmit(event: Event): void {
        event.preventDefault();

        if (this.registerForm().invalid()) {
            return;
        }

        this.errorMessage.set('');

        const success =
            this.authService.register(
                this.registerModel()
            );

        if (!success) {
            this.errorMessage.set(
                'An account with that email already exists'
            );

            return;
        }

        this.router.navigate([
            '/login'
        ]);
    }
}