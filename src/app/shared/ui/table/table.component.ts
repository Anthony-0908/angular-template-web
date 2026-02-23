import { Component, ContentChild, EventEmitter, Input, Output, TemplateRef } from '@angular/core'
import { TableModule } from 'primeng/table'
import { TableColumn } from './table-column.model'
import { PhosphorIconComponent } from "../phosphor-icon/phosphor-icon.component";
import { SkeletonModule } from 'primeng/skeleton'
import { CommonModule } from '@angular/common';
import { CheckboxModule } from 'primeng/checkbox';

@Component({
  selector: 'app-table',
  imports: [
    CommonModule, 
    TableModule, 
    SkeletonModule,
    CheckboxModule,
    PhosphorIconComponent
  ],
  templateUrl: './table.component.html',
  styleUrl: './table.component.css'
})
export class TableComponent {
  @Input()
  public columns: TableColumn[] = []
  @Input()
  public data: any[] = []
  @Input()
  public isLoading: boolean = true
  @Input()
  public hasSelector: boolean = false
  
  @Input()
  public selection: any
  @Output()
  public selectionChange = new EventEmitter<any | null>()
  
  @ContentChild('row', { static: false })
  public rowTemplate: TemplateRef<any> | null = null

  protected readonly skeletons = Array
      .from({ length: 10 })
      .fill(0)
      .map((_, i) => i + 1)
}
