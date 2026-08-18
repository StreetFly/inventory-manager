import { Component, inject, signal } from '@angular/core';
import { email, form, FormField, required } from '@angular/forms/signals';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../auth.service';

@Component({
    selector: 'app-login',
    imports: [
        FormField,
        RouterLink
    ],
    templateUrl: './login.html',
    styleUrl: './login.css'
})
export class Login {
    private readonly authService =
        inject(AuthService);

    private readonly router =
        inject(Router);

    errorMessage = signal('');

    loginModel = signal({
        email: '',
        password: ''
    });

    loginForm = form(
        this.loginModel,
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
        }
    );

    onSubmit(event: Event): void {
        event.preventDefault();

        if (this.loginForm().invalid()) {
            return;
        }

        this.errorMessage.set('');

        const success =
            this.authService.login(
                this.loginModel()
            );

        if (!success) {
            this.errorMessage.set(
                'Invalid email or password'
            );

            return;
        }

        this.router.navigate([
            '/objects'
        ]);
    }
}