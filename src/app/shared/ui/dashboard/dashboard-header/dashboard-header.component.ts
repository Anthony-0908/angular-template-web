import { Component, EventEmitter, Input, Output } from '@angular/core'

import { ButtonModule } from 'primeng/button'

import { PhosphoriconPipe } from '@shared/pipes/phosphoricon.pipe'

@Component({
  selector: 'app-dashboard-header',
  imports: [ButtonModule, PhosphoriconPipe],
  templateUrl: './dashboard-header.component.html',
  styleUrl: './dashboard-header.component.css',
})
export class DashboardHeaderComponent {
  @Input()
  public title!: string
  @Output()
  public toggle = new EventEmitter<void>()
}
