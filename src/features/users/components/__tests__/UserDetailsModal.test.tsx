import { render, screen } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import { UserDetailsModal } from '../UserDetailsModal'
import type { User } from '../../../../types/user.types'

const mockUser: User = {
  id: 1,
  name: 'John Doe',
  username: 'johndoe',
  email: 'john@example.com',
  phone: '123-456-7890',
  website: 'johndoe.com',
  imageUrl: 'https://picsum.photos/seed/1/200/200',
  address: {
    street: '123 Main St',
    suite: 'Apt 4',
    city: 'New York',
    zipcode: '10001',
    geo: {
      lat: '40.7128',
      lng: '-74.0060',
    },
  },
  company: {
    name: 'Company Inc',
    catchPhrase: 'Great company',
    bs: 'Business',
  },
}

describe('UserDetailsModal', () => {
  it('renders user details correctly', () => {
    const onClose = vi.fn()

    render(<UserDetailsModal open={true} user={mockUser} onClose={onClose} />)

    expect(screen.getByText('User Details')).toBeInTheDocument()
    expect(screen.getByText('John Doe')).toBeInTheDocument()
    expect(screen.getByText('@johndoe')).toBeInTheDocument()
    expect(screen.getByText('john@example.com')).toBeInTheDocument()
    expect(screen.getByText('123-456-7890')).toBeInTheDocument()
    expect(screen.getByText('johndoe.com')).toBeInTheDocument()
  })

  it('renders address information when available', () => {
    const onClose = vi.fn()

    render(<UserDetailsModal open={true} user={mockUser} onClose={onClose} />)

    expect(screen.getByText(/New York/)).toBeInTheDocument()
  })

  it('renders company information when available', () => {
    const onClose = vi.fn()

    render(<UserDetailsModal open={true} user={mockUser} onClose={onClose} />)

    expect(screen.getByText('Company Inc')).toBeInTheDocument()
  })

  it('does not render when user is null', () => {
    const onClose = vi.fn()

    const { container } = render(<UserDetailsModal open={true} user={null} onClose={onClose} />)

    expect(container.firstChild).toBeNull()
  })
})

