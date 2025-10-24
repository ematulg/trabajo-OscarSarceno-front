import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';
import { loginGuard } from './guards/login.guard';

export const routes: Routes = [
    {
        path: 'login',
        // canActivate: [loginGuard],
        loadComponent: () => import('./pages/login-page/login-page.component').then(m => m.default),
    },
    {
        path: '',
        loadComponent: () => import('./layouts/main-layout/main-layout.component').then(m => m.default),
        canActivate: [authGuard],
        children: [
            { path: '', redirectTo: 'home', pathMatch: 'full' },
            {
                path: 'home',
                loadComponent: () => import('./pages/home-page/home-page.component').then(m => m.default)
            },
            {
                path: 'products',
                loadComponent: () => import('./pages/products-page/products-page.component').then(m => m.default)
            },
            {
                path: 'sales',
                loadComponent: () => import('./pages/sales-page/sales-page.component').then(m => m.default)
            },
            {
                path: 'inventory',
                loadComponent: () => import('./pages/inventory-page/inventory-page.component').then(m => m.default)
            },
        ]
    },
    { path: '**', redirectTo: '' }
];
