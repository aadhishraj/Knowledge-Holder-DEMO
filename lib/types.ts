export type ItemType = 'article' | 'youtube' | 'product' | 'note'
export type ItemStatus = 'saved' | 'want_to_buy' | 'comparing' | 'purchased'

export interface IItem {
  _id?: string
  title: string
  type: ItemType
  url?: string
  tags: string[]
  status: ItemStatus
  note?: string
  collection?: string
  createdAt?: string
  updatedAt?: string
}

export interface IWaitlist {
  email: string
  source?: string
}

export interface ApiResponse<T = unknown> {
  success: boolean
  data?: T
  message?: string
  error?: string
}
