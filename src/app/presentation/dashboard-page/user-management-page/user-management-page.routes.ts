import { Routes } from '@angular/router'

export const USER_MANAGEMENT_PAGE_ROUTES: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'users',
  },
  {
    path: 'users',
    loadComponent: () =>
      import('./users-page/user-list/user-list.component').then(
        (c) => c.UserListComponent,
      ),
  },
]
