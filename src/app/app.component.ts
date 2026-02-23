import { Component } from '@angular/core'
import { RouterOutlet } from '@angular/router'

import { TableModule } from 'primeng/table'

@Component({
  selector: 'app-root',
  imports: [TableModule, RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  constructor() {
    this.setApex()
  }
  private setApex(): void {
    window.Apex = {
      stroke: {
        width: 3,
      },
    }
  }
}
