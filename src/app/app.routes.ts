import { Routes } from '@angular/router'

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('@presentation/dashboard-page/dashboard-page.component').then(
        (c) => c.DashboardPageComponent,
      ),
    loadChildren: () =>
      import('@presentation/dashboard-page/dashboard-page.routes').then(
        (m) => m.DASHBOARD_PAGE_ROUTES,
      ),
  },
]