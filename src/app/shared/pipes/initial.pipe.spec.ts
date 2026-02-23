import { InitialPipe } from './initial.pipe'

describe('InitialPipe', () => {
  it('create an instance', () => {
    const pipe = new InitialPipe()
    expect(pipe).toBeTruthy()
  })
  it('should be KMR', () => {
    const pipe = new InitialPipe()
    expect(pipe.transform('Keanno Manuel Regino')).toBe('KMR')
  })
})
