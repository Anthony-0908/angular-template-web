import { Component, ContentChild, EventEmitter, Input, Output, TemplateRef } from '@angular/core';
import { PhosphoriconPipe } from '@shared/pipes/phosphoricon.pipe';
import { ButtonModule } from 'primeng/button';
import { Divider } from "primeng/divider";
import { MenuModule } from 'primeng/menu';
import { MenuItem } from 'primeng/api';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { InputTextModule } from 'primeng/inputtext';
import { TableModule } from "primeng/table";
import { ListLayoutActionItem } from './list-layout-action-item.model';
import { ListLayoutType } from './list-layout.type';
import { CommonModule } from '@angular/common';
import { SelectModule } from 'primeng/select';
import { FloatLabelModule } from "primeng/floatlabel"
import { NgScrollbarModule } from "ngx-scrollbar";
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-list-layout',
  imports: [CommonModule, FormsModule, ButtonModule, PhosphoriconPipe, Divider, MenuModule, FloatLabelModule, InputTextModule, SelectModule, IconFieldModule, InputIconModule, TableModule, NgScrollbarModule],
  templateUrl: './list-layout.component.html',
  styleUrl: './list-layout.component.css'
})
export class ListLayoutComponent {
  @Input({ required: true })
  public title!: string

  @Input({ required: true })
  public subtitle!: string
  
  @Input()
  public actions: ListLayoutActionItem[] = []

  @Input()
  public placeholder: string = 'Search'

  @Input()
  public layout: ListLayoutType = 'table'
  @Output()
  public layoutChange = new EventEmitter<ListLayoutType>()
  
  @Input()
  public search: string = ''
  @Output()
  public searchChange = new EventEmitter<string>()
  
  @ContentChild('table', { static: false })
  protected readonly tableTpl: TemplateRef<any> | null = null
  @ContentChild('list', { static: false })
  protected readonly listTpl: TemplateRef<any> | null = null

  protected get actionToMenuItems(): MenuItem[] {
    return this.actions.map(action => ({
      label: action.label,
      icon: action.icon,
      command: action.command
    }))
  }

  protected isLayoutSelected(layout: ListLayoutType): boolean {
    return this.layout === layout
  }
}
