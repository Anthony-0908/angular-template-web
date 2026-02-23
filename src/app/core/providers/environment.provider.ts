import { environment } from '@environments/environment'

import {
  EnvironmentProviders,
  InjectionToken,
  makeEnvironmentProviders,
} from '@angular/core'

export const FRONTEND_URL = new InjectionToken<string>('FRONTEND_URL')
export const BACKEND_URL = new InjectionToken<string>('BACKEND_URL')

export function provideEnvironments(): EnvironmentProviders {
  return makeEnvironmentProviders([
    {
      provide: FRONTEND_URL,
      useValue: environment.frontendUrl,
    },
    {
      provide: BACKEND_URL,
      useValue: environment.backendUrl,
    },
  ])
}
