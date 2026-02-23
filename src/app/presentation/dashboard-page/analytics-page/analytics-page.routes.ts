import { Routes } from '@angular/router'

export const ANALYTICS_PAGE_ROUTES: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'overview',
  },
  {
    path: 'overview',
    loadComponent: () =>
      import('./overview/overview.component').then((c) => c.OverviewComponent),
  },
]
