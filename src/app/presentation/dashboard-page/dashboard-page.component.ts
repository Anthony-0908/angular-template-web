import { Component } from '@angular/core'
import { RouterOutlet } from '@angular/router'

import { UserVm } from '@shared/models/user.vm'
import { DashboardComponent } from '@shared/ui/dashboard/dashboard.component'

import { SIDEBAR_ITEMS } from './dashboard-page.constant'

@Component({
  selector: 'app-dashboard-page',
  imports: [DashboardComponent, RouterOutlet],
  providers: [],
  templateUrl: './dashboard-page.component.html',
  styleUrl: './dashboard-page.component.css',
})
export class DashboardPageComponent {
  protected readonly sidebarItems = SIDEBAR_ITEMS
  protected get user(): UserVm {
    return {
      firstName: 'Keanno Manuel',
      middleName: '',
      lastName: 'Regino',
      role: 'Role#1',
    }
  }
}
