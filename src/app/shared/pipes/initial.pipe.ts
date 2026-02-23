import { Pipe, PipeTransform } from '@angular/core'

@Pipe({
  name: 'initial',
})
export class InitialPipe implements PipeTransform {
  transform(name: string): string {
    if (!name) return ''
    return name
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .map((w) => w[0])
      .join('')
      .toUpperCase()
  }
}
