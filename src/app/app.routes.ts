import { Routes } from '@angular/router';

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
        title: 'Create Object'
    },
    {
        path: 'inventory/:id',
        loadComponent: () =>
            import('./objects/object-details/object-details').then(m => m.ObjectDetails),
        title: 'Inventory Details',
        data: {
            source: 'inventory'
        }
    },
    {
        path: 'inventory/:id/edit',
        loadComponent: () =>
            import('./objects/object-form/object-form').then(m => m.ObjectForm),
        title: 'Edit Object'
    },
    {
        path: 'saved',
        loadComponent: () =>
            import('./saved/saved-list/saved-list').then(m => m.SavedList),
        title: 'Saved Items'
    },
    {
        path: '**',
        loadComponent: () =>
            import('./shared/not-found/not-found').then(m => m.NotFound),
        title: 'Page Not Found',
    },
];
