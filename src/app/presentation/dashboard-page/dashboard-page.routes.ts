import { Routes } from '@angular/router'

export const DASHBOARD_PAGE_ROUTES: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'analytics',
  },
  {
    path: 'analytics',
    loadComponent: () =>
      import('./analytics-page/analytics-page.component').then(
        (c) => c.AnalyticsPageComponent,
      ),
    loadChildren: () =>
      import('./analytics-page/analytics-page.routes').then(
        (m) => m.ANALYTICS_PAGE_ROUTES,
      ),
  },
  {
    path: 'user-management',
    loadComponent: () =>
      import('./user-management-page/user-management-page.component').then(
        (c) => c.UserManagementPageComponent,
      ),
    loadChildren: () =>
      import('./user-management-page/user-management-page.routes').then(
        (m) => m.USER_MANAGEMENT_PAGE_ROUTES,
      ),
  },
]
