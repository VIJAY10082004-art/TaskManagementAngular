import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth-guard';

export const routes: Routes = [
// Protected route - only accessible if user is logged in
  {
    path: 'tasks',
    loadComponent: () =>
      import('./task/task-list/task-list').then(m => m.TaskList),
    canActivate: [authGuard] // checks authentication before allowing access
  },

  // Public route - login page
  {
    path: 'login',
    loadComponent: () =>
      import('./auth/login/login').then(m => m.Login)
  },

  // Public route - register page
  {
    path: 'register',
    loadComponent: () =>
      import('./auth/register/register').then(m => m.Register)
  },

  // Default route - redirects to login when app loads
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },

  // Handles invalid routes and redirects to login
  {
    path: '**',
    redirectTo: 'login'
  }
];
