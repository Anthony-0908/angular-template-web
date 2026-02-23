import { signalStore } from '@ngrx/signals'

import { inject } from '@angular/core'

import { UserApiService } from '@data/users/user-api.service'

import {
  createQuery,
  withQueries,
} from '@shared/extensions/with-queries.extension'

export const UserListStore = signalStore(
  withQueries((store) => {
    const service = inject(UserApiService)
    return {
      users: createQuery({
        tags: ['users'],
        filters: { search: '' },
        cacheTTL: 30_000,
        loadFn: ({ filters }) => service.findMany(),
      }),
    }
  }),
)
