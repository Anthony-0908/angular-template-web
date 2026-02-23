import { Injectable } from '@angular/core'

import { AbstractEntityService } from '@data/common/abstracts/entity-service.abstract'

import { User } from '@domain/users/user.model'

import { UserMapper } from './user.mapper'
import { UserResponse } from './user.response'

@Injectable({
  providedIn: 'root',
})
export class UserApiService extends AbstractEntityService<UserResponse, User> {
  public constructor() {
    super('/users', UserMapper)
  }
}