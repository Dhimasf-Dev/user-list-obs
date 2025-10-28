import { useCallback } from 'react'
import type { UseUserCardProps } from '../types'

export const useUserCard = ({ user, onEdit, onDelete, onSelect }: UseUserCardProps) => {
  const handleCardClick = useCallback(() => {
    onSelect(user)
  }, [user, onSelect])

  const handleEdit = useCallback((e: React.MouseEvent) => {
    e.stopPropagation()
    onEdit(user)
  }, [user, onEdit])

  const handleDelete = useCallback((e: React.MouseEvent) => {
    e.stopPropagation()
    onDelete(user)
  }, [user, onDelete])

  return {
    handleCardClick,
    handleEdit,
    handleDelete,
  }
}
