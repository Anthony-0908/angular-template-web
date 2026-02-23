import { Component, inject } from '@angular/core'
import { FormsModule } from '@angular/forms'

import { MenuItem } from 'primeng/api'
import { ButtonModule } from 'primeng/button'
import { InputTextModule } from 'primeng/inputtext'
import { MenuModule } from 'primeng/menu'
import { TableModule } from 'primeng/table'
import { DividerModule } from 'primeng/divider'

import { UserListStore } from './user-list.store'
import { TableColumn } from '@shared/ui/table/table-column.model'
import { phosphoricon } from '@shared/utilities/phosphor-icon.util'
import { ListLayoutComponent } from "@shared/ui/layouts/list-layout/list-layout.component";
import { ListLayoutActionItem } from '@shared/ui/layouts/list-layout/list-layout-action-item.model'
import { TableComponent } from "@shared/ui/table/table.component";
import { PhosphoriconPipe } from '@shared/pipes/phosphoricon.pipe'
import { ListLayoutType } from '@shared/ui/layouts/list-layout/list-layout.type'

@Component({
  selector: 'app-user-list',
  imports: [
    MenuModule,
    ButtonModule,
    InputTextModule,
    FormsModule,
    TableModule,
    DividerModule,
    ListLayoutComponent,
    TableComponent,
    PhosphoriconPipe
],
  providers: [UserListStore],
  templateUrl: './user-list.component.html',
  styleUrl: './user-list.component.css',
})
export class UserListComponent {
  protected readonly store = inject(UserListStore)
  protected readonly columns: TableColumn[] = [
    {
      label: 'Name',
      field: 'name',
      sortable: true
    },
    {
      label: 'Company',
      field: 'company',
      sortable: true
    },
    {
      label: 'Phone',
      field: 'phone',
      sortable: true
    },
    {
      label: '',
      field: '',
      sortable: false
    }
  ]
  protected readonly actions: ListLayoutActionItem[] = [
    {
      label: 'Invite User',
      icon: phosphoricon('paper-plane-right'),
      severity: 'secondary',
      command: () => {}
    },
    {
      label: 'Add User',
      icon: phosphoricon('plus'),
      command: () => {}
    }
  ]
  protected readonly items: MenuItem[] = [
    {
      label: 'Edit',
      icon: phosphoricon('pencil-line'),
    },
    {
      label: 'Delete',
      icon: phosphoricon('trash'),
    },
  ]

  protected layout: ListLayoutType = 'table'
  
  public constructor() {}

  protected refresh(): void {
    this.store.usersReload()
  }
}
