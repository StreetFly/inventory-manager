import { Routes } from '@angular/router';
import { Home } from './home/home';
import { ObjectList } from './objects/object-list/object-list';
import { ObjectDetails } from './objects/object-details/object-details';
import { ObjectForm } from './objects/object-form/object-form';
import { NotFound } from './shared/not-found/not-found';
import { SavedList } from './saved/saved-list/saved-list';

export const routes: Routes = [
    {
        path: '',
        component: Home,
        title: 'Dashboard',
    },
    {
        path: 'objects',
        component: ObjectList,
        title: 'Objects',
    },
    {
        path: 'objects/:id',
        component: ObjectDetails,
        title: 'Object Details',
    },
    {
        path: 'inventory/new',
        component: ObjectForm,
        title: 'Create Object'
    },
    {
        path: 'inventory/:id',
        component: ObjectDetails,
        title: 'Inventory Details'
    },
    {
        path: 'inventory/:id/edit',
        component: ObjectForm,
        title: 'Edit Object'
    },
    {
        path: 'saved',
        component: SavedList,
        title: 'Saved Items'
    },
    {
        path: '**',
        component: NotFound,
        title: 'Page Not Found',
    },
];
