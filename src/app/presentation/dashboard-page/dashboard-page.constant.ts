import { DashboardSidebarItem } from '@shared/ui/dashboard/dashboard-sidebar/dashboard-sidebar-item/dashboard-sidebar-item.model'

export const SIDEBAR_ITEMS: DashboardSidebarItem[] = [
  {
    icon: 'chart-bar',
    label: 'Analytics',
    children: [
      {
        label: 'Dashboard',
        route: '/analytics/overview',
      },
      {
        label: 'Sales Analysis',
      },
    ],
  },
  {
    icon: 'users',
    label: 'USER MANAGEMENT',
    children: [
      {
        label: 'User List',
        route: '/user-management/users',
      },
      {
        label: 'Role List',
      },
    ],
  },
  {
    icon: 'calendar',
    label: 'Planning',
    children: [
      {
        label: 'Task List',
      },
      {
        label: 'Task Detail',
      },
    ],
  },
  {
    icon: 'keyhole',
    label: 'Authentication',
    children: [
      {
        label: 'Sign-in Form',
      },
      {
        label: 'Register Form',
      },
    ],
  },
]
