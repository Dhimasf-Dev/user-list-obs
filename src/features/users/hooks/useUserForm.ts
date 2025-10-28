import { useState, useEffect } from 'react'
import type { UseUserFormProps, UserFormData, UserFormErrors } from '../types'
import { userFormSchema } from '../config/formSchema'

export const useUserForm = ({ user, open }: UseUserFormProps) => {
  const [formData, setFormData] = useState<UserFormData>({
    name: '',
    username: '',
    email: '',
    phone: '',
    website: '',
  })

  const [errors, setErrors] = useState<UserFormErrors>({})

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name,
        username: user.username,
        email: user.email,
        phone: user.phone,
        website: user.website,
      })
    } else {
      setFormData({
        name: '',
        username: '',
        email: '',
        phone: '',
        website: '',
      })
    }
    setErrors({})
  }, [user, open])

  const validate = (): boolean => {
    const newErrors: UserFormErrors = {}
    
    userFormSchema.forEach((field) => {
      const value = formData[field.key]
      const validation = field.validation
      
      if (!validation) return
      
      if (validation.required && !value.trim()) {
        newErrors[field.key] = `${field.label} is required`
      } else if (validation.pattern && value && !validation.pattern.test(value)) {
        newErrors[field.key] = validation.customMessage || `Invalid ${field.label}`
      }
    })

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleChange = (field: keyof UserFormData) => (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    let value = e.target.value
    
    if (field === 'phone') {
      value = value.replace(/[^0-9\s\-+()]/g, '')
    }
    
    setFormData((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
  }

  const resetForm = () => {
    setFormData({
      name: '',
      username: '',
      email: '',
      phone: '',
      website: '',
    })
    setErrors({})
  }

  return {
    formData,
    errors,
    validate,
    handleChange,
    resetForm,
  }
}
