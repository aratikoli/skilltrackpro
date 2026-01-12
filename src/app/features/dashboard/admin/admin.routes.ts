import { Routes } from '@angular/router';
import { AdminLayoutComponent } from './layout/admin-layout.component';
import { AdminDashboardComponent } from './dashboard/admin-dashboard.component';

export const ADMIN_ROUTES: Routes = [
  {
    path: '',
    component: AdminLayoutComponent,
    children: [
      { path: '', component: AdminDashboardComponent, title: 'Admin · Dashboard' },
      // feel free to add more:
      // { path: 'skills', loadComponent: () => import('./pages/skills-page.component').then(m => m.SkillsPageComponent) },
      // { path: 'analytics', loadComponent: () => import('./pages/analytics-page.component').then(m => m.AnalyticsPageComponent) },
      // { path: 'settings', loadComponent: () => import('./pages/settings-page.component').then(m => m.SettingsPageComponent) },
    ],
  },
];
