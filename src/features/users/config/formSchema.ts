import type { FieldConfig } from '../types'

export const userFormSchema: FieldConfig[] = [
  {
    key: 'name',
    label: 'Name',
    type: 'text',
    placeholder: 'Enter full name',
    validation: {
      required: true,
    },
  },
  {
    key: 'username',
    label: 'Username',
    type: 'text',
    placeholder: 'Enter username',
    validation: {
      required: true,
    },
  },
  {
    key: 'email',
    label: 'Email',
    type: 'email',
    placeholder: 'Enter email address',
    validation: {
      required: true,
      pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
      customMessage: 'Invalid email format',
    },
  },
  {
    key: 'phone',
    label: 'Phone',
    type: 'tel',
    placeholder: 'Enter phone number',
    inputProps: {
      inputMode: 'tel',
      pattern: '[0-9\s\-+()]*',
    },
    validation: {
      required: true,
      pattern: /^[\d\s\-+()]+$/,
      customMessage: 'Phone must contain only numbers, spaces, dashes, plus sign, and parentheses',
    },
  },
  {
    key: 'website',
    label: 'Website',
    type: 'text',
    placeholder: 'Enter website',
    validation: {
      required: true,
    },
  },
]
