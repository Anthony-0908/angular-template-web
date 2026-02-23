import { Pipe, PipeTransform } from '@angular/core'

import { PhosphorIconVariant } from '@shared/types/phosphoricon-variant.type'
import { phosphoricon } from '@shared/utilities/phosphor-icon.util'

@Pipe({
  name: 'phosphoricon',
})
export class PhosphoriconPipe implements PipeTransform {
  transform(name: string, variant: PhosphorIconVariant = ''): string {
    return phosphoricon(name, variant)
  }
}
