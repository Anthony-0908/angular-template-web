import { delay, of } from 'rxjs'

import { HttpInterceptorFn, HttpResponse } from '@angular/common/http'

export const mockInterceptor: HttpInterceptorFn = (req, next) => {
  if (req.url.includes('/api/users')) {
    return of(
      new HttpResponse({
        body: [
          {
            id: '63358718-be66-4e25-9dc9-11b749fba5f0',
            name: 'Lind Buckenham',
            role: 'Construction Worker',
            company: 'Riffpath',
            phone: '129-624-9390',
          },
          {
            id: '99c4a308-d887-4afd-841e-f9a98570cc74',
            name: 'Amby Rustan',
            role: 'Electrician',
            company: 'Lazz',
            phone: '951-967-4204',
          },
          {
            id: '0d35b55b-0f31-45bb-82e9-2188c26c8918',
            name: 'Steffane Nolte',
            role: 'Electrician',
            company: 'Buzzdog',
            phone: '542-451-8316',
          },
          {
            id: '8597f75a-d689-4026-bca7-779e56f623fa',
            name: 'Thane Folcarelli',
            role: 'Construction Foreman',
            company: 'Chatterpoint',
            phone: '571-557-7527',
          },
          {
            id: '8e4694c4-a7d0-4b04-a925-9f8060c986ba',
            name: 'Renate Saltmarsh',
            role: 'Project Manager',
            company: 'Jabbercube',
            phone: '490-601-4873',
          },
          {
            id: '9f5b2da2-03fa-44be-8c15-b1008de3b6e0',
            name: 'Bonita Pleasance',
            role: 'Electrician',
            company: 'Realbuzz',
            phone: '828-341-2563',
          },
          {
            id: '5067a0e7-0be6-4086-a8a7-0c44ba7b315f',
            name: 'Nydia Mugford',
            role: 'Construction Expeditor',
            company: 'Tekfly',
            phone: '366-442-7311',
          },
          {
            id: 'a69db6d6-497b-47fc-bde5-99677619a2ff',
            name: 'Sidney Argent',
            role: 'Surveyor',
            company: 'Youopia',
            phone: '658-580-9860',
          },
          {
            id: '11765095-1d6a-4f7c-a4a8-dd2590435366',
            name: 'Kimberley Gotts',
            role: 'Construction Worker',
            company: 'Bubbletube',
            phone: '460-216-5337',
          },
          {
            id: '6d5060b9-32c3-4488-99db-2c8337fb646f',
            name: 'Dewey Ruthven',
            role: 'Subcontractor',
            company: 'Camimbo',
            phone: '304-386-1407',
          },
        ],
        status: 200,
      }),
    ).pipe(delay(2000))
  }
  return next(req)
}
