import { Observable } from 'rxjs'

import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http'
import { inject } from '@angular/core'

import { BACKEND_URL } from '@core/providers/environment.provider'

type ResponseType = 'arraybuffer' | 'blob' | 'json' | 'text'
type Method = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'

export abstract class AbstractRestfulService {
  private readonly http: HttpClient = inject(HttpClient)
  private readonly baseUrl: string = inject(BACKEND_URL)

  protected constructor(protected readonly resource: string) {}

  protected get<T>(
    endpoint: string = '',
    params?: HttpParams,
    headers?: HttpHeaders,
  ): Observable<T> {
    return this.request('GET', endpoint, undefined, params, headers)
  }
  protected post<T>(
    endpoint: string = '',
    body?: any,
    params?: HttpParams,
    headers?: HttpHeaders,
  ): Observable<T> {
    return this.request('POST', endpoint, body, params, headers)
  }
  protected put<T>(
    endpoint: string = '',
    body?: any,
    params?: HttpParams,
    headers?: HttpHeaders,
  ): Observable<T> {
    return this.request('PUT', endpoint, body, params, headers)
  }
  protected patch<T>(
    endpoint: string = '',
    body?: any,
    params?: HttpParams,
    headers?: HttpHeaders,
  ): Observable<T> {
    return this.request('PATCH', endpoint, body, params, headers)
  }
  protected delete<T>(
    endpoint: string = '',
    params?: HttpParams,
    headers?: HttpHeaders,
  ): Observable<T> {
    return this.request('DELETE', endpoint, undefined, params, headers)
  }
  private request<T>(
    method: Method,
    endpoint: string,
    body?: any,
    params?: HttpParams,
    headers?: HttpHeaders,
    responseType: ResponseType = 'json',
  ): Observable<T> {
    const url = `${this.baseUrl}${this.resource}${endpoint}`
    return this.http.request<T>(method, url, {
      body,
      params,
      headers,
      withCredentials: true,
      responseType: responseType as any,
    })
  }
}
