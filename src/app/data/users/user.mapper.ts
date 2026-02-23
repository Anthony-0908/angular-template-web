import { Mapper } from '@data/common/interfaces/mapper.interface'

import { User } from '@domain/users/user.model'

import { UserResponse } from './user.response'

export const UserMapper: Mapper<UserResponse, User> = {
  fromJson: (response: UserResponse): User => {
    return {
      id: response.id,
      name: response.name,
      role: response.role,
      company: response.company,
      phone: response.phone,
    }
  },
}
