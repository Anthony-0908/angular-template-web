import { NgScrollbarModule } from 'ngx-scrollbar'

import { Component, EventEmitter, Input, Output } from '@angular/core'

import { UserVm } from '@shared/models/user.vm'

import { DashboardSidebarFooterComponent } from './dashboard-sidebar-footer/dashboard-sidebar-footer.component'
import { DashboardSidebarItemComponent } from './dashboard-sidebar-item/dashboard-sidebar-item.component'
import { DashboardSidebarItem } from './dashboard-sidebar-item/dashboard-sidebar-item.model'

@Component({
  selector: 'app-dashboard-sidebar',
  imports: [
    NgScrollbarModule,
    DashboardSidebarItemComponent,
    DashboardSidebarFooterComponent,
  ],
  templateUrl: './dashboard-sidebar.component.html',
  styleUrl: './dashboard-sidebar.component.css',
})
export class DashboardSidebarComponent {
  @Input()
  public user!: UserVm
  @Input()
  public items!: DashboardSidebarItem[]
  @Input()
  public openItems!: Set<DashboardSidebarItem>
  @Input()
  public maximize!: boolean
  @Output()
  public toggle = new EventEmitter()
  @Output()
  public toggleItem = new EventEmitter<DashboardSidebarItem>()
}
