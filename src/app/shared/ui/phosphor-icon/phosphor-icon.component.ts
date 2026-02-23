import { Component, Input } from '@angular/core'

import { PhosphorIconVariant } from '@shared/types/phosphoricon-variant.type'
import { phosphoricon } from '@shared/utilities/phosphor-icon.util'

@Component({
  selector: 'app-phosphor-icon',
  imports: [],
  templateUrl: './phosphor-icon.component.html',
  styleUrl: './phosphor-icon.component.css',
})
export class PhosphorIconComponent {
  @Input()
  public name?: string
  @Input()
  public hidden: boolean = false
  @Input()
  public variant: PhosphorIconVariant = ''

  protected get icon(): string {
    return phosphoricon(this.name ?? 'question', this.variant)
  }
}
