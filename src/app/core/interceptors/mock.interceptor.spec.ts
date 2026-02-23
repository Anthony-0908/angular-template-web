import { HttpInterceptorFn } from '@angular/common/http'
import { TestBed } from '@angular/core/testing'

import { mockInterceptor } from './mock.interceptor'

describe('mockInterceptor', () => {
  const interceptor: HttpInterceptorFn = (req, next) =>
    TestBed.runInInjectionContext(() => mockInterceptor(req, next))

  beforeEach(() => {
    TestBed.configureTestingModule({})
  })

  it('should be created', () => {
    expect(interceptor).toBeTruthy()
  })
})
