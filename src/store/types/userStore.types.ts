import type { User, CreateUserInput, UpdateUserInput } from '../../types/user.types'

export interface UserState {
  users: User[]
  loading: boolean
  error: string | null
  selectedUser: User | null
  operationLoading: boolean

  setUsers: (users: User[]) => void
  setLoading: (loading: boolean) => void
  setError: (error: string | null) => void
  setSelectedUser: (user: User | null) => void

  addUser: (userInput: CreateUserInput) => Promise<void>
  updateUser: (userInput: UpdateUserInput) => Promise<void>
  deleteUser: (id: number) => Promise<void>
  fetchUsers: () => Promise<void>
}

