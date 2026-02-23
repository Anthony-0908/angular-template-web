import { Observable, map } from 'rxjs'

import { Id } from '@domain/common/types/id.type'

import { Mapper } from '../interfaces/mapper.interface'
import { AbstractRestfulService } from './restful-service.abstract'
import { QueryParams } from '../interfaces/query-params.interface'
import { HttpParams } from '@angular/common/http'

export abstract class AbstractEntityService<
  TResponse,
  TModel,
> extends AbstractRestfulService {
  protected constructor(
    resource: string,
    private readonly mapper: Mapper<TResponse, TModel>,
  ) {
    super(resource)
  }
  public create<T>(model: TModel): Observable<T> {
    return this.post('', model)
  }
  public update<T>(id: Id, model: Partial<TModel>): Observable<T> {
    return this.put(`/${id}`, model)
  }
  public remove<T>(id: Id): Observable<T> {
    return this.delete(`/${id}`)
  }
  public find(id: Id): Observable<TModel> {
    return this.get<TResponse>(`/${id}`).pipe(
      map((res) => this.mapper.fromJson(res)),
    )
  }
  public findMany(): Observable<TModel[]> {
    return this.get<TResponse[]>().pipe(
      map((res) => res.map(this.mapper.fromJson)),
    )
  }
  private toHttpQueryParams(obj: Record<string, any>): HttpParams {
    return new HttpParams({
      fromObject: Object
        .entries(obj)
        .filter(([_, value]) => value !== null && value !== undefined)
        .reduce((acc, [key, value]) => {
          (acc as any)[key] = value
          return acc
        }, {}
      )
    })
  }
}
