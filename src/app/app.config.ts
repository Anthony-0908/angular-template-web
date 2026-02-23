import { provideHttpClient, withInterceptors } from '@angular/common/http'
import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core'
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async'
import { provideRouter } from '@angular/router'

import { providePrimeNG } from 'primeng/config'

import { provideHotToastConfig } from '@ngxpert/hot-toast'

import { mockInterceptor } from '@core/interceptors/mock.interceptor'
import { provideEnvironments } from '@core/providers/environment.provider'

import { routes } from './app.routes'
import { theme } from './app.theme'

export const appConfig: ApplicationConfig = {
  providers: [
    provideAnimationsAsync(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideHttpClient(withInterceptors([mockInterceptor])),
    provideEnvironments(),
    providePrimeNG(theme),
    provideHotToastConfig({
      dismissible: true,
    }),
    provideRouter(routes),
  ],
}
