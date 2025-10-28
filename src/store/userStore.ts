import { create } from 'zustand'
import type { User } from '../types/user.types'
import type { UserState } from './types'

const generateRandomImageUrl = (seed: number): string => {
  const baseUrl = import.meta.env.VITE_AVATAR_BASE_URL
  const size = import.meta.env.VITE_AVATAR_SIZE || '200'
  return `${baseUrl}/seed/${seed}/${size}/${size}`
}

export const useUserStore = create<UserState>((set) => ({
  users: [],
  loading: false,
  error: null,
  selectedUser: null,
  operationLoading: false,

  setUsers: (users) => set({ users }),

  setLoading: (loading) => set({ loading }),

  setError: (error) => set({ error }),

  setSelectedUser: (user) => set({ selectedUser: user }),

  addUser: async (userInput) => {
    set({ operationLoading: true, error: null })
    try {
      const newUser: User = {
        id: Date.now(),
        ...userInput,
        username: userInput.username || userInput.name.toLowerCase().replace(' ', ''),
        imageUrl: generateRandomImageUrl(Date.now()),
        address: {
          street: '',
          suite: '',
          city: '',
          zipcode: '',
          geo: { lat: '', lng: '' },
        },
        company: {
          name: '',
          catchPhrase: '',
          bs: '',
        },
      }

      set((state) => ({
        users: [...state.users, newUser],
        operationLoading: false,
      }))
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : 'Failed to create user',
        operationLoading: false,
      })
    }
  },

  updateUser: async (userInput) => {
    set({ operationLoading: true, error: null })
    try {
      set((state) => ({
        users: state.users.map((user) =>
          user.id === userInput.id ? { ...user, ...userInput } : user
        ),
        operationLoading: false,
      }))
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : 'Failed to update user',
        operationLoading: false,
      })
    }
  },

  deleteUser: async (id) => {
    set({ operationLoading: true, error: null })
    try {
      set((state) => ({
        users: state.users.filter((user) => user.id !== id),
        selectedUser: state.selectedUser?.id === id ? null : state.selectedUser,
        operationLoading: false,
      }))
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : 'Failed to delete user',
        operationLoading: false,
      })
    }
  },

  fetchUsers: async () => {
    set({ loading: true, error: null })
    try {
      const response = await fetch('/users.json')
      if (!response.ok) {
        throw new Error('Failed to fetch users')
      }
      const users = await response.json()
      const usersWithImages = users.map((user: User, index: number) => ({
        ...user,
        imageUrl: generateRandomImageUrl(user.id + index),
      }))
      set({ users: usersWithImages, loading: false })
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : 'Failed to fetch users',
        loading: false,
      })
    }
  },
}))
