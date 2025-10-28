import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Box,
} from '@mui/material'
import { useUserForm } from '../hooks/useUserForm'
import type { UserFormProps } from '../types'
import { userFormSchema } from '../config/formSchema'

export const UserForm = ({ open, user, onClose, onSubmit, isEdit = false }: UserFormProps) => {
  const { formData, errors, validate, handleChange } = useUserForm({ user, open })

  const handleSubmit = () => {
    if (validate()) {
      onSubmit(formData)
      onClose()
    }
  }

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle sx={{ pb: 2, pt: 3, px: 3 }}>
        {isEdit ? 'Edit User' : 'Add New User'}
      </DialogTitle>
      <DialogContent sx={{ px: 3 }}>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: 2 }}>
          {userFormSchema.map((field) => (
            <TextField
              key={field.key}
              fullWidth
              label={field.label}
              type={field.type}
              value={formData[field.key]}
              onChange={handleChange(field.key)}
              error={!!errors[field.key]}
              helperText={errors[field.key]}
              placeholder={field.placeholder}
              inputProps={field.inputProps}
            />
          ))}
        </Box>
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 3, pt: 2 }}>
        <Button onClick={onClose}>Cancel</Button>
        <Button onClick={handleSubmit} variant="contained" color="primary">
          {isEdit ? 'Update' : 'Add'}
        </Button>
      </DialogActions>
    </Dialog>
  )
}
