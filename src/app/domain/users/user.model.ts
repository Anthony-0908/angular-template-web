import { Id } from '@domain/common/types/id.type'

export interface User {
  id: Id
  name: string
  role: string
  company: string
  phone: string
}
