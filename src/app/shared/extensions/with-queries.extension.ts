import { tapResponse } from '@ngrx/operators'
import {
  SignalStoreFeature,
  SignalStoreFeatureResult,
  StateSignals,
  patchState,
  signalStoreFeature,
  withComputed,
  withMethods,
  withState,
} from '@ngrx/signals'

import {
  EMPTY,
  Observable,
  debounceTime,
  distinctUntilChanged,
  exhaustMap,
  switchMap,
  timer,
} from 'rxjs'

import { Signal, computed, untracked } from '@angular/core'
import { toObservable } from '@angular/core/rxjs-interop'

type CacheEntry = { value: any; timestamp: number }
type ResourceStatus = 'idle' | 'loading' | 'resolved' | 'error'

interface QueryOptions<T extends any, P extends any, F extends any> {
  params?: P
  filters?: F
  cacheTTL?: number
  pollingInterval?: number
  tags?: string[]
  loadFn: (args: { params: P; filters: F }) => Observable<T>
}

type QueryMap = Record<string, QueryOptions<any, any, any>>
type QueryStateKeys<Qm extends QueryMap> = {
  [K in keyof Qm as `${K & string}Status`]: ResourceStatus
} & {
  [K in keyof Qm as `${K & string}Data`]: Qm[K] extends QueryOptions<
    infer T,
    any,
    any
  >
    ? T | null
    : never
} & {
  [K in keyof Qm as `${K & string}Error`]: Error | null
} & {
  [K in keyof Qm as `${K & string}Params`]: Qm[K] extends QueryOptions<
    any,
    infer P,
    any
  >
    ? P | null
    : never
} & {
  [K in keyof Qm as `${K & string}Filters`]: Qm[K] extends QueryOptions<
    any,
    any,
    infer F
  >
    ? F
    : never
} & {
  [K in keyof Qm as `${K & string}_Cache`]: Record<string, CacheEntry>
} & {
  [K in keyof Qm as `${K & string}_Reload`]: number
}

type QueryComputedKeys<Qm extends QueryMap> = {
  [K in keyof Qm as `${K & string}IsLoading`]: Signal<boolean>
} & {
  [K in keyof Qm as `${K & string}IsResolved`]: Signal<boolean>
} & {
  [K in keyof Qm as `${K & string}IsError`]: Signal<boolean>
}

type QueryMethodKeys<Qm extends QueryMap> = {
  [K in keyof Qm as `${K & string}Reload`]: () => void
} & {
  [K in keyof Qm as `${K & string}SetFilters`]: (
    filters: Qm[K] extends QueryOptions<any, any, infer F>
      ? Partial<F> | null
      : never,
  ) => void
}

export function withQueries<
  Input extends SignalStoreFeatureResult,
  Qm extends QueryMap,
>(
  queryMap: (
    store: StateSignals<Input['state']> & Input['props'] & Input['methods'],
  ) => Qm,
): SignalStoreFeature<
  Input,
  {
    state: QueryStateKeys<Qm>
    props: QueryComputedKeys<Qm>
    methods: QueryMethodKeys<Qm>
  }
> {
  return (store) => {
    const factory = queryMap({
      ...store.stateSignals,
      ...store.props,
      ...store.methods,
    })

    const keys = Object.keys(factory)

    const state = keys.reduce((state: any, key: string) => {
      const query = factory[key]
      state[`${key}Status`] = 'loading'
      state[`${key}Data`] = null
      state[`${key}Error`] = null
      state[`${key}Params`] = query.params
      state[`${key}Filters`] = query.filters
      state[`${key}_Reload`] = 0
      state[`${key}_Cache`] = {}
      return state
    }, {} as QueryStateKeys<Qm>)

    const props = (state: any) => {
      return keys.reduce((props: any, key: string) => {
        props[`${key}IsLoading`] = computed(
          () => state[`${key}Status`]() === 'loading',
        )
        props[`${key}IsResolved`] = computed(
          () => state[`${key}Status`]() === 'resolved',
        )
        props[`${key}IsError`] = computed(
          () => state[`${key}Status`]() === 'error',
        )
        return props
      }, {} as QueryComputedKeys<Qm>)
    }

    const methods = (state: any) => {
      return keys.reduce((methods: any, key: string) => {
        const query = factory[key]

        const isCacheValid = (entry: CacheEntry | undefined) => {
          if (!entry) return false
          if (!query.cacheTTL) return true
          return Date.now() - entry.timestamp < query.cacheTTL
        }

        const args$ = toObservable(
          computed(() => ({
            params: state[`${key}Params`](),
            filters: state[`${key}Filters`](),
            reload: state[`${key}_Reload`](),
          })),
        )

        args$.pipe(
          debounceTime(300),
          distinctUntilChanged((a, b) => JSON.stringify(a) === JSON.stringify(b)),
          switchMap((args) => {
            const polling$ = query.pollingInterval
              ? timer(0, query.pollingInterval)
              : timer(0)
            return polling$.pipe(
              exhaustMap(() => {
                const id = JSON.stringify(args)
                const cache = untracked(() => state[`${key}_Cache`]())
                const entry = cache[id]

                if (isCacheValid(entry)) {
                  patchState(state, {
                    [`${key}Status`]: 'resolved',
                    [`${key}Data`]: entry.value,
                    [`${key}Error`]: null,
                  })
                  return EMPTY
                }
                  
                patchState(state, {
                  [`${key}Status`]: 'loading',
                  [`${key}Data`]: null,
                  [`${key}Error`]: null
                })

                return query.loadFn({
                  params: args.params,
                  filters: args.filters,
                }).pipe(
                  tapResponse({
                    next: (value) => {
                      patchState(state, {
                        [`${key}Status`]: 'resolved',
                        [`${key}Data`]: value,
                        [`${key}Error`]: null,
                        [`${key}_Cache`]: {
                          ...cache,
                          [id]: { value: value, timestamp: Date.now() },
                        },
                      })
                    },
                    error: (error) => {
                      patchState(state, {
                        [`${key}Status`]: 'error',
                        [`${key}Error`]: error,
                      })
                    }
                  })
                )
              }
            ))
          }),
        )
        .subscribe()

        methods[`${key}Reload`] = () => {
          patchState(state, {
            [`${key}_Reload`]: state[`${key}_Reload`]() + 1,
          })
        }
        methods[`${key}SetFilters`] = (filters: Partial<any>) => {
          patchState(state, {
            [`${key}Filters`]: {
              ...state[`${key}Filters`](),
              ...filters,
            },
          })
        }

        return methods
      }, {} as QueryMethodKeys<Qm>)
    }

    return signalStoreFeature(
      withState(state),
      withComputed(props),
      withMethods(methods),
    )(store) as any
  }
}

export function createQuery<T extends any, P extends any, F extends any>(
  options: QueryOptions<T, P, F>,
): QueryOptions<T, P, F> {
  return options
}
