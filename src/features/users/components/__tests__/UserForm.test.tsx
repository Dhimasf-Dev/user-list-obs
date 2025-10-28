import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import { UserForm } from '../UserForm'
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

describe('UserForm', () => {
  it('renders add user form', () => {
    const onSubmit = vi.fn()
    const onClose = vi.fn()

    render(<UserForm open={true} onClose={onClose} onSubmit={onSubmit} />)

    expect(screen.getByText('Add New User')).toBeInTheDocument()
    expect(screen.getByLabelText('Name')).toBeInTheDocument()
    expect(screen.getByLabelText('Username')).toBeInTheDocument()
    expect(screen.getByLabelText('Email')).toBeInTheDocument()
  })

  it('renders edit user form with user data', () => {
    const onSubmit = vi.fn()
    const onClose = vi.fn()

    render(<UserForm open={true} user={mockUser} onClose={onClose} onSubmit={onSubmit} isEdit />)

    expect(screen.getByText('Edit User')).toBeInTheDocument()
    expect(screen.getByDisplayValue('John Doe')).toBeInTheDocument()
    expect(screen.getByDisplayValue('johndoe')).toBeInTheDocument()
    expect(screen.getByDisplayValue('john@example.com')).toBeInTheDocument()
  })

  it('submits form with valid data', async () => {
    const onSubmit = vi.fn()
    const onClose = vi.fn()

    render(<UserForm open={true} onClose={onClose} onSubmit={onSubmit} />)

    fireEvent.change(screen.getByLabelText('Name'), { target: { value: 'Jane Doe' } })
    fireEvent.change(screen.getByLabelText('Username'), { target: { value: 'janedoe' } })
    fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'jane@example.com' } })
    fireEvent.change(screen.getByLabelText('Phone'), { target: { value: '098-765-4321' } })
    fireEvent.change(screen.getByLabelText('Website'), { target: { value: 'janedoe.com' } })

    const submitButton = screen.getByText('Add')
    fireEvent.click(submitButton)

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith({
        name: 'Jane Doe',
        username: 'janedoe',
        email: 'jane@example.com',
        phone: '098-765-4321',
        website: 'janedoe.com',
      })
    })
  })

  it('shows validation errors for empty fields', async () => {
    const onSubmit = vi.fn()
    const onClose = vi.fn()

    render(<UserForm open={true} onClose={onClose} onSubmit={onSubmit} />)

    const submitButton = screen.getByText('Add')
    fireEvent.click(submitButton)

    await waitFor(() => {
      expect(screen.getByText('Name is required')).toBeInTheDocument()
    })

    expect(onSubmit).not.toHaveBeenCalled()
  })
})

