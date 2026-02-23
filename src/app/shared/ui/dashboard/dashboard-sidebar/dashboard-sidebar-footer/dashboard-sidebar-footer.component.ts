import { Component, EventEmitter, Input, Output } from '@angular/core'

import { UserVm } from '@shared/models/user.vm'
import { InitialPipe } from '@shared/pipes/initial.pipe'

@Component({
  selector: 'app-dashboard-sidebar-footer',
  imports: [InitialPipe],
  templateUrl: './dashboard-sidebar-footer.component.html',
  styleUrl: './dashboard-sidebar-footer.component.css',
})
export class DashboardSidebarFooterComponent {
  @Input()
  public user!: UserVm
  @Input()
  public maximize: boolean = false
  @Output()
  public clickAvatar = new EventEmitter()
}
