import { Routes } from '@angular/router';
import { canActivateAuth } from './auth/auth.guard';

export const routes: Routes = [
    { path: 'login', loadComponent: () => import('./login/login.component').then(m => m.LoginComponent) },
    { path: 'home', canActivate: [canActivateAuth], loadComponent: () => import('./home/home.component').then(m => m.HomeComponent) },
    { path: '', pathMatch: 'full', redirectTo: '/home' },
    { path: '**', redirectTo: '/home' }
];
