import { Card, CardContent, Avatar, Typography, IconButton } from '@mui/material'
import { Delete, Edit } from '@mui/icons-material'
import { useUserCard } from '../hooks/useUserCard'
import type { UserCardProps } from '../types'

export const UserCard = ({ user, onEdit, onDelete, onSelect }: UserCardProps) => {
  const { handleCardClick, handleEdit, handleDelete } = useUserCard({
    user,
    onEdit,
    onDelete,
    onSelect,
  })

  return (
    <Card
      sx={{
        cursor: 'pointer',
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        '&:hover': {
          transform: 'translateY(-8px)',
          boxShadow: '0 12px 24px rgba(0, 0, 0, 0.4)',
          '& .MuiCardContent-root': {
            backgroundColor: 'rgba(88, 166, 255, 0.05)',
          },
        },
      }}
      onClick={handleCardClick}
    >
      <CardContent sx={{ display: 'flex', gap: 2, alignItems: 'center', p: 2 }}>
        <Avatar
          src={user.imageUrl}
          alt={user.name}
          sx={{ width: 64, height: 64 }}
        />
        <div style={{ flex: 1, minWidth: 0 }}>
          <Typography variant="h6" component="div" noWrap>
            {user.name}
          </Typography>
          <Typography variant="body2" color="text.secondary" noWrap>
            @{user.username}
          </Typography>
          <Typography variant="body2" color="text.secondary" noWrap>
            {user.email}
          </Typography>
        </div>
        <div>
          <IconButton
            size="small"
            color="primary"
            onClick={handleEdit}
            aria-label="edit user"
          >
            <Edit />
          </IconButton>
          <IconButton
            size="small"
            color="error"
            onClick={handleDelete}
            aria-label="delete user"
          >
            <Delete />
          </IconButton>
        </div>
      </CardContent>
    </Card>
  )
}
