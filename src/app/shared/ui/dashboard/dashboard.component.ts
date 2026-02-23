import { filter, map, shareReplay } from 'rxjs'

import { AfterViewInit, Component, Input, OnInit, effect, inject, signal } from '@angular/core'
import { NavigationEnd, Router } from '@angular/router'

import { UserVm } from '../../models/user.vm'
import { DashboardHeaderComponent } from './dashboard-header/dashboard-header.component'
import { DashboardSidebarItem } from './dashboard-sidebar/dashboard-sidebar-item/dashboard-sidebar-item.model'
import { DashboardSidebarComponent } from './dashboard-sidebar/dashboard-sidebar.component'
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout'
import { ScreenService } from '@shared/services/screen.service'

@Component({
  selector: 'app-dashboard',
  imports: [DashboardHeaderComponent, DashboardSidebarComponent],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css',
})
export class DashboardComponent implements AfterViewInit {
  protected readonly router = inject(Router)

  @Input({ required: true })
  public user!: UserVm

  @Input({ required: true })
  public title: string = 'Angular Template Web'

  @Input({ required: true })
  public sidebarItems!: DashboardSidebarItem[]

  protected readonly screen = inject(ScreenService)

  protected isSidebarMaximize: boolean = false
  protected isMobile: boolean = false

  protected readonly openSidebarItems = signal(new Set<DashboardSidebarItem>())
  private readonly openSidebarItemsCache = signal(new Set<DashboardSidebarItem>())

  constructor() {
    effect(() => {
      if (this.screen.isDesktop()) {
        this.isSidebarMaximize = true
      }
    })
  }

  public ngAfterViewInit(): void {
    this.syncSidebarItemsWithRoute()
    this.router.events
      .pipe(filter((e) => e instanceof NavigationEnd))
      .subscribe(() => {
        this.syncSidebarItemsWithRoute()
      })
  }
  private syncSidebarItemsWithRoute(): void {
    this.openSidebarItemsRecursively(this.sidebarItems)
  }
  private openSidebarItemsRecursively(
    items: DashboardSidebarItem[],
    combine: DashboardSidebarItem[] = [],
  ): void {
    for (const item of items) {
      if (item.route && this.router.url.startsWith(item.route)) {
        combine.forEach((c) => {
          const next = new Set(this.openSidebarItems())

          next.add(c)

          this.openSidebarItems.set(next)
          this.openSidebarItemsCache.set(new Set(next))
        })
      }
      if (item.children?.length) {
        this.openSidebarItemsRecursively(item.children, [
          ...item.children,
          item,
        ])
      }
    }
  }
  protected toggleSidebarItem(item: DashboardSidebarItem): void {
    console.log(item)
    const next = new Set(this.openSidebarItems())

    next.has(item) ? next.delete(item) : next.add(item)

    if (this.screen.isMobile() && !!item.route) {
      this.isSidebarMaximize = false
    }
    if (this.screen.isDesktop()) {
      this.isSidebarMaximize = true
    }
    

    // if (this.screen.isMobile() && this.isSidebarMaximize && item.route) {
    //   this.isSidebarMaximize = false
    // }
    // if (!this.isMobile && !this.isSidebarMaximize) {
    //   this.isSidebarMaximize = true
    // }

    this.openSidebarItems.set(next)
    this.openSidebarItemsCache.set(new Set(next))
  }
  protected toggleSidebarRoutedItem(): void {
    if (this.isMobile && this.isSidebarMaximize) {
      this.isSidebarMaximize = false
    }
  }
  protected toggleSidebar(): void {
    this.isSidebarMaximize = !this.isSidebarMaximize
    this.isSidebarMaximize
      ? this.openSidebarItems.set(new Set(this.openSidebarItemsCache()))
      : this.openSidebarItems.set(new Set())
  }
}
