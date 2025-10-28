import {
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  Avatar,
  Typography,
  Box,
  Divider,
  Chip,
} from '@mui/material'
import CloseIcon from '@mui/icons-material/Close'
import EmailIcon from '@mui/icons-material/Email'
import PhoneIcon from '@mui/icons-material/Phone'
import LanguageIcon from '@mui/icons-material/Language'
import LocationOnIcon from '@mui/icons-material/LocationOn'
import BusinessIcon from '@mui/icons-material/Business'
import type { UserDetailsModalProps } from '../types'

export const UserDetailsModal = ({ open, user, onClose }: UserDetailsModalProps) => {
  if (!user) return null

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle sx={{ pb: 2, pt: 3, px: 4 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="h5">User Details</Typography>
          <IconButton onClick={onClose} aria-label="close">
            <CloseIcon />
          </IconButton>
        </Box>
      </DialogTitle>
      <DialogContent dividers sx={{ px: 4, py: 3 }}>
        <Box sx={{ textAlign: 'center', mb: 4 }}>
          <Avatar
            src={user.imageUrl}
            alt={user.name}
            sx={{ width: 120, height: 120, mx: 'auto', mb: 2 }}
          />
          <Typography variant="h4" gutterBottom>
            {user.name}
          </Typography>
          <Chip label={`@${user.username}`} variant="outlined" />
        </Box>

        <Divider sx={{ my: 3 }} />

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          <Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
              <EmailIcon color="primary" />
              <Typography variant="subtitle2" color="text.secondary">
                Email
              </Typography>
            </Box>
            <Typography variant="body1">{user.email}</Typography>
          </Box>

          <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 3 }}>
            <Box sx={{ flex: 1 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                <PhoneIcon color="primary" />
                <Typography variant="subtitle2" color="text.secondary">
                  Phone
                </Typography>
              </Box>
              <Typography variant="body1">{user.phone}</Typography>
            </Box>

            <Box sx={{ flex: 1 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                <LanguageIcon color="primary" />
                <Typography variant="subtitle2" color="text.secondary">
                  Website
                </Typography>
              </Box>
              <Typography variant="body1">{user.website}</Typography>
            </Box>
          </Box>

          {user.address.city && (
            <Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                <LocationOnIcon color="primary" />
                <Typography variant="subtitle2" color="text.secondary">
                  Address
                </Typography>
              </Box>
              <Typography variant="body1">
                {user.address.street}, {user.address.suite}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {user.address.city}, {user.address.zipcode}
              </Typography>
            </Box>
          )}

          {user.company.name && (
            <Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                <BusinessIcon color="primary" />
                <Typography variant="subtitle2" color="text.secondary">
                  Company
                </Typography>
              </Box>
              <Typography variant="body1">{user.company.name}</Typography>
              <Typography variant="body2" color="text.secondary">
                {user.company.catchPhrase}
              </Typography>
            </Box>
          )}
        </Box>
      </DialogContent>
    </Dialog>
  )
}
