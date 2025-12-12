import { Routes } from '@angular/router';
import { authGuardsGuard } from './auth/auth-guards.guard';
import { Head_Admin_Guard } from './Users/Head_Admin/guard.guard';
import { superAdminGuard } from './Users/Super_Admin/super-admin.guard';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'auth',
        pathMatch: 'full'
    },
    {
        path: 'auth',
        canActivate: [authGuardsGuard],
        loadChildren: () => import('./auth/Auth.routes').then(m => m.AUTH_ROUTES)
    },
    {
        path: 'Head_Admin',
        canActivate: [Head_Admin_Guard],
        loadChildren: () => import('./Users/Head_Admin/Head_Admin_Routes').then(m => m.Head_Admin_Routes),
        data: { role: 'Head Admin' }
    },
    {
        path : 'Super_Admin',
        canActivate:[superAdminGuard],
        loadChildren:() => import('./Users/Super_Admin/Super_Admin_Routes').then(m => m.Super_Admin_routes),
        data : { role : 'Super Admin'}
    }



];
