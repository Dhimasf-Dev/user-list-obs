import type { User } from '../../../types/user.types'

export interface UserCardProps {
  user: User
  onEdit: (user: User) => void
  onDelete: (user: User) => void
  onSelect: (user: User) => void
}

export interface UserFormData {
  name: string
  username: string
  email: string
  phone: string
  website: string
}

export interface UserFormProps {
  open: boolean
  user?: User | null
  onClose: () => void
  onSubmit: (data: UserFormData) => void
  isEdit?: boolean
}

export interface UserDetailsModalProps {
  open: boolean
  user: User | null
  onClose: () => void
}

