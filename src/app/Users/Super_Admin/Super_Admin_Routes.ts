import { Routes } from "@angular/router";

export const Super_Admin_routes : Routes = [
    {
        path : '',
        redirectTo : 'Dashboard',
        pathMatch : "full"
    },
    {
        path : 'Dashboard',
        loadComponent:() => import('./dashboard/dashboard.component').then(m => m.DashboardComponent)
    }
]
