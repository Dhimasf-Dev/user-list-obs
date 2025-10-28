import { describe, it, expect, beforeEach, vi } from 'vitest'
import { useUserStore } from '../userStore'
import type { User, CreateUserInput, UpdateUserInput } from '../../types/user.types'

beforeEach(() => {
  globalThis.fetch = vi.fn() as any
})

describe('userStore', () => {
  beforeEach(() => {
    useUserStore.setState({
      users: [],
      loading: false,
      error: null,
      selectedUser: null,
      operationLoading: false,
    })
    vi.clearAllMocks()
  })

  it('initializes with empty state', () => {
    const state = useUserStore.getState()
    expect(state.users).toEqual([])
    expect(state.loading).toBe(false)
    expect(state.error).toBeNull()
    expect(state.selectedUser).toBeNull()
    expect(state.operationLoading).toBe(false)
  })

  it('fetches users successfully', async () => {
    const mockUsers = [
      {
        id: 1,
        name: 'John Doe',
        username: 'johndoe',
        email: 'john@example.com',
        phone: '123-456-7890',
        website: 'johndoe.com',
      },
    ]

    ;(fetch as ReturnType<typeof vi.fn>).mockResolvedValueOnce({
      ok: true,
      json: async () => mockUsers,
    })

    await useUserStore.getState().fetchUsers()

    const state = useUserStore.getState()
    expect(state.users.length).toBeGreaterThan(0)
    expect(state.loading).toBe(false)
  })

  it('adds a user successfully', async () => {
    const userInput: CreateUserInput = {
      name: 'Jane Doe',
      username: 'janedoe',
      email: 'jane@example.com',
      phone: '098-765-4321',
      website: 'janedoe.com',
    }

    ;(fetch as ReturnType<typeof vi.fn>).mockResolvedValueOnce({
      ok: true,
      json: async () => ({ id: 101, ...userInput }),
    })

    await useUserStore.getState().addUser(userInput)

    const state = useUserStore.getState()
    expect(state.users.length).toBe(1)
    expect(state.users[0].name).toBe('Jane Doe')
    expect(state.operationLoading).toBe(false)
  })

  it('updates a user successfully', async () => {
    const user: User = {
      id: 1,
      name: 'John Doe',
      username: 'johndoe',
      email: 'john@example.com',
      phone: '123-456-7890',
      website: 'johndoe.com',
      imageUrl: 'https://example.com/image.jpg',
      address: {
        street: '',
        suite: '',
        city: '',
        zipcode: '',
        geo: { lat: '', lng: '' },
      },
      company: { name: '', catchPhrase: '', bs: '' },
    }

    useUserStore.setState({ users: [user] })

    ;(fetch as ReturnType<typeof vi.fn>).mockResolvedValueOnce({
      ok: true,
      json: async () => ({ ...user, name: 'Jane Doe' }),
    })

    const updateInput: UpdateUserInput = {
      id: 1,
      name: 'Jane Doe',
      username: 'janedoe',
      email: 'jane@example.com',
      phone: '098-765-4321',
      website: 'janedoe.com',
    }

    await useUserStore.getState().updateUser(updateInput)

    const state = useUserStore.getState()
    expect(state.users[0].name).toBe('Jane Doe')
    expect(state.operationLoading).toBe(false)
  })

  it('deletes a user successfully', async () => {
    const user: User = {
      id: 1,
      name: 'John Doe',
      username: 'johndoe',
      email: 'john@example.com',
      phone: '123-456-7890',
      website: 'johndoe.com',
      imageUrl: 'https://example.com/image.jpg',
      address: {
        street: '',
        suite: '',
        city: '',
        zipcode: '',
        geo: { lat: '', lng: '' },
      },
      company: { name: '', catchPhrase: '', bs: '' },
    }

    useUserStore.setState({ users: [user] })

    ;(fetch as ReturnType<typeof vi.fn>).mockResolvedValueOnce({
      ok: true,
    })

    await useUserStore.getState().deleteUser(1)

    const state = useUserStore.getState()
    expect(state.users).toHaveLength(0)
    expect(state.operationLoading).toBe(false)
  })

  it('sets selected user', () => {
    const user: User = {
      id: 1,
      name: 'John Doe',
      username: 'johndoe',
      email: 'john@example.com',
      phone: '123-456-7890',
      website: 'johndoe.com',
      imageUrl: 'https://example.com/image.jpg',
      address: {
        street: '',
        suite: '',
        city: '',
        zipcode: '',
        geo: { lat: '', lng: '' },
      },
      company: { name: '', catchPhrase: '', bs: '' },
    }

    useUserStore.getState().setSelectedUser(user)

    const state = useUserStore.getState()
    expect(state.selectedUser).toEqual(user)
  })

  it('handles fetch error', async () => {
    ;(fetch as ReturnType<typeof vi.fn>).mockRejectedValueOnce(
      new Error('Network error')
    )

    await useUserStore.getState().fetchUsers()

    const state = useUserStore.getState()
    expect(state.error).toBeDefined()
    expect(state.loading).toBe(false)
  })
})
