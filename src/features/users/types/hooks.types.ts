import type { User } from '../../../types/user.types'
import type { UserFormData } from './components.types'

export interface UseUserCardProps {
  user: User
  onEdit: (user: User) => void
  onDelete: (user: User) => void
  onSelect: (user: User) => void
}

export interface UseUserFormProps {
  user?: User | null
  open: boolean
}

export type UserFormErrors = Partial<UserFormData>

export interface SnackbarState {
  open: boolean
  message: string
}

export interface DeleteDialogState {
  open: boolean
  user: User | null
}

export interface UseUserListReturn {
  users: User[]
  loading: boolean
  error: string | null
  selectedUser: User | null
  operationLoading: boolean
  isFormOpen: boolean
  editingUser: User | null
  snackbar: SnackbarState
  deleteDialog: DeleteDialogState
  handleAddUser: () => void
  handleEditUser: (user: User) => void
  handleDeleteUser: (user: User) => void
  handleConfirmDelete: () => Promise<void>
  handleSelectUser: (user: User) => void
  handleCloseModal: () => void
  handleFormSubmit: (data: UserFormData) => Promise<void>
  closeSnackbar: () => void
  closeDeleteDialog: () => void
  closeForm: () => void
}

