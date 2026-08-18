import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, Router } from '@angular/router';
import { AuthService } from '../../auth/auth.service';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  readonly authService =
    inject(AuthService);

  private readonly router =
    inject(Router);

  logout(): void {
    this.authService.logout();

    this.router.navigate([
        '/login'
    ]);
  }
}
