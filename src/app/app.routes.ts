import { Routes } from '@angular/router';
import { authGuard } from './auth/auth.guard';
import { adminGuard } from './auth/admin.guard';

export const routes: Routes = [
    {
        path: '',
        loadComponent: () =>
            import('./home/home').then(m => m.Home),
        title: 'Dashboard',
    },
    {
        path: 'objects',
        loadComponent: () =>
            import('./objects/object-list/object-list').then(m => m.ObjectList),
        title: 'Objects',
    },
    {
        path: 'objects/:id',
        loadComponent: () =>
            import('./objects/object-details/object-details').then(m => m.ObjectDetails),
        title: 'Object Details',
        data: {
            source: 'public'
        }
    },
    {
        path: 'inventory/new',
        loadComponent: () =>
            import('./objects/object-form/object-form').then(m => m.ObjectForm),
        canActivate: [
            authGuard
        ],
        title: 'Create Object'
    },
    {
        path: 'inventory/:id',
        loadComponent: () =>
            import('./objects/object-details/object-details').then(m => m.ObjectDetails),
        canActivate: [
            authGuard
        ],
        title: 'Inventory Details',
        data: {
            source: 'inventory'
        }
    },
    {
        path: 'inventory/:id/edit',
        loadComponent: () =>
            import('./objects/object-form/object-form').then(m => m.ObjectForm),
        canActivate: [
            authGuard
        ],
        title: 'Edit Object'
    },
    {
        path: 'saved',
        loadComponent: () =>
            import('./saved/saved-list/saved-list').then(m => m.SavedList),
        canActivate: [
            authGuard
        ],
        title: 'Saved Items'
    },
    {
        path: 'login',
        loadComponent: () =>
            import('./auth/login/login')
                .then(m => m.Login),
        title: 'Login'
    },
    {
        path: 'register',
        loadComponent: () =>
            import('./auth/register/register')
                .then(m => m.Register),
        title: 'Register'
    },
    {
        path: 'admin',
        loadComponent: () =>
            import('./admin/admin')
                .then(m => m.Admin),
        canActivate: [
            adminGuard
        ],
        title: 'Admin Panel'
    },
    {
        path: '**',
        loadComponent: () =>
            import('./shared/not-found/not-found').then(m => m.NotFound),
        title: 'Page Not Found',
    },
];
