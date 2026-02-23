import { PhosphorIconVariant } from '@shared/types/phosphoricon-variant.type'

export function phosphoricon(
  name: string,
  variant: PhosphorIconVariant = '',
): string {
  return `ph${variant ? `-${variant}` : ''} ph-${name}`
}
