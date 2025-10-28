import { useEffect, useState } from 'react'
import { useUserStore } from '../../../store/userStore'
import type { User } from '../../../types/user.types'
import type { UserFormData, SnackbarState, DeleteDialogState, UseUserListReturn } from '../types'

export const useUserList = (): UseUserListReturn => {
  const {
    users,
    loading,
    error,
    selectedUser,
    operationLoading,
    fetchUsers,
    addUser,
    updateUser,
    deleteUser,
    setSelectedUser,
  } = useUserStore()

  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingUser, setEditingUser] = useState<User | null>(null)
  const [snackbar, setSnackbar] = useState<SnackbarState>({ open: false, message: '' })
  const [deleteDialog, setDeleteDialog] = useState<DeleteDialogState>({ open: false, user: null })

  useEffect(() => {
    fetchUsers()
  }, [fetchUsers])

  const handleAddUser = () => {
    setEditingUser(null)
    setIsFormOpen(true)
  }

  const handleEditUser = (user: User) => {
    setEditingUser(user)
    setIsFormOpen(true)
  }

  const handleDeleteUser = (user: User) => {
    setDeleteDialog({ open: true, user })
  }

  const handleConfirmDelete = async () => {
    if (deleteDialog.user) {
      await deleteUser(deleteDialog.user.id)
      if (!error) {
        setSnackbar({ open: true, message: `${deleteDialog.user.name} has been deleted successfully` })
      }
      setDeleteDialog({ open: false, user: null })
    }
  }

  const handleSelectUser = (user: User) => {
    setSelectedUser(user)
  }

  const handleCloseModal = () => {
    setSelectedUser(null)
  }

  const handleFormSubmit = async (data: UserFormData) => {
    if (editingUser) {
      await updateUser({ ...data, id: editingUser.id })
      if (!error) {
        setSnackbar({ open: true, message: `${data.name} has been updated successfully` })
      }
    } else {
      await addUser(data)
      if (!error) {
        setSnackbar({ open: true, message: `${data.name} has been added successfully` })
      }
    }
    setIsFormOpen(false)
  }

  const closeSnackbar = () => {
    setSnackbar({ open: false, message: '' })
  }

  const closeDeleteDialog = () => {
    setDeleteDialog({ open: false, user: null })
  }

  const closeForm = () => {
    setIsFormOpen(false)
  }

  return {
    users,
    loading,
    error,
    selectedUser,
    operationLoading,
    isFormOpen,
    editingUser,
    snackbar,
    deleteDialog,
    handleAddUser,
    handleEditUser,
    handleDeleteUser,
    handleConfirmDelete,
    handleSelectUser,
    handleCloseModal,
    handleFormSubmit,
    closeSnackbar,
    closeDeleteDialog,
    closeForm,
  }
}
