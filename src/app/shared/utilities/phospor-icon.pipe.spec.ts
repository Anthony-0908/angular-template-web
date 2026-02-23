import { phosphoricon } from './phosphor-icon.util'

describe('phoshporicon', () => {
  it('should be ph ph-user', () => {
    const result = phosphoricon('user')
    expect(result).toBe('ph ph-user')
  })
  it('should be ph-duotone ph-user', () => {
    const result = phosphoricon('user', 'duotone')
    expect(result).toBe('ph-duotone ph-user')
  })
  it('should be ph-fill ph-user', () => {
    const result = phosphoricon('user', 'fill')
    expect(result).toBe('ph-fill ph-user')
  })
})
