import { Component, EventEmitter, Input, Output } from '@angular/core'
import { RouterLink, RouterLinkActive } from '@angular/router'

import { RippleModule } from 'primeng/ripple'

import { PhosphorIconComponent } from '@shared/ui/phosphor-icon/phosphor-icon.component'

import { DashboardSidebarItem } from './dashboard-sidebar-item.model'

@Component({
  selector: 'app-dashboard-sidebar-item',
  imports: [
    PhosphorIconComponent, 
    RouterLink, 
    RouterLinkActive, 
    RippleModule
  ],
  templateUrl: './dashboard-sidebar-item.component.html',
  styleUrl: './dashboard-sidebar-item.component.css',
})
export class DashboardSidebarItemComponent {
  @Input()
  public item!: DashboardSidebarItem
  @Input()
  public level: number = 0
  @Input()
  public maximize: boolean = false
  @Input()
  public openItems!: Set<DashboardSidebarItem>
  @Output()
  public toggle = new EventEmitter<DashboardSidebarItem>()

  protected get isOpen(): boolean {
    return this.maximize && this.openItems.has(this.item)
  }
}
