import type { Routes } from '@angular/router';
import { DashboardLayoutComponent } from './layouts/dashboard-layout';
import { DepartmentPage } from './pages/departments/department';
import { DocumentsPage } from './pages/documents/documents.page';
import { Home } from './pages/home/home';
import { Login } from './pages/login/login';
import { MembershipPage } from './pages/membership/membership';
import { ProfilePage } from './pages/profile/profile.page';
import { SettingsPage } from './pages/settings/settings.page';

export const routes: Routes = [
  {
    path: '',
    component: DashboardLayoutComponent,
    children: [
      {
        path: '',
        pathMatch: 'full',
        redirectTo: 'overview',
      },
      {
        path: 'overview',
        component: Home,
      },

      {
        path: 'documents',
        component: DocumentsPage,
      },
      {
        path: 'membership',
        component: MembershipPage,
      },
      {
        path: 'departments',
        component: DepartmentPage,
      },
      {
        path: 'settings',
        component: SettingsPage,
      },
      {
        path: 'profile',
        component: ProfilePage,
      },
    ],
  },
  {
    path: 'login',
    component: Login,
  },
  {
    path: '**',
    redirectTo: 'overview',
  },
];
