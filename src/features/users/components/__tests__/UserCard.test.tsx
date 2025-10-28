import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import { UserCard } from '../UserCard'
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

describe('UserCard', () => {
  it('renders user information correctly', () => {
    const onEdit = vi.fn()
    const onDelete = vi.fn()
    const onSelect = vi.fn()

    render(<UserCard user={mockUser} onEdit={onEdit} onDelete={onDelete} onSelect={onSelect} />)

    expect(screen.getByText('John Doe')).toBeInTheDocument()
    expect(screen.getByText('@johndoe')).toBeInTheDocument()
    expect(screen.getByText('john@example.com')).toBeInTheDocument()
  })

  it('calls onSelect when card is clicked', () => {
    const onEdit = vi.fn()
    const onDelete = vi.fn()
    const onSelect = vi.fn()

    const { container } = render(<UserCard user={mockUser} onEdit={onEdit} onDelete={onDelete} onSelect={onSelect} />)

    const card = container.querySelector('.MuiCard-root')
    expect(card).toBeInTheDocument()
    
    if (card) {
      fireEvent.click(card)
    }

    expect(onSelect).toHaveBeenCalledWith(mockUser)
  })

  it('calls onEdit when edit button is clicked', () => {
    const onEdit = vi.fn()
    const onDelete = vi.fn()
    const onSelect = vi.fn()

    render(<UserCard user={mockUser} onEdit={onEdit} onDelete={onDelete} onSelect={onSelect} />)

    const editButton = screen.getByLabelText('edit user')
    fireEvent.click(editButton)

    expect(onEdit).toHaveBeenCalledWith(mockUser)
  })

  it('calls onDelete when delete button is clicked', () => {
    const onEdit = vi.fn()
    const onDelete = vi.fn()
    const onSelect = vi.fn()

    render(<UserCard user={mockUser} onEdit={onEdit} onDelete={onDelete} onSelect={onSelect} />)

    const deleteButton = screen.getByLabelText('delete user')
    fireEvent.click(deleteButton)

    expect(onDelete).toHaveBeenCalledWith(mockUser)
  })
})

