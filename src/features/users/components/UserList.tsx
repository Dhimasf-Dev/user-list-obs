import {
  Container,
  Typography,
  Button,
  Box,
  CircularProgress,
  Alert,
  AppBar,
  Toolbar,
  Backdrop,
  Snackbar,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
} from '@mui/material'
import AddIcon from '@mui/icons-material/Add'
import { UserCard } from './UserCard'
import { UserDetailsModal } from './UserDetailsModal'
import { UserForm } from './UserForm'
import { useUserList } from '../hooks/useUserList'

export const UserList = () => {
  const {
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
  } = useUserList()

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            User Management
          </Typography>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ py: 4, flex: 1 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
          <Typography variant="h4" component="h1">
            Users
          </Typography>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={handleAddUser}
            size="large"
            disabled={operationLoading}
          >
            Add User
          </Button>
        </Box>

        {loading && (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
            <CircularProgress />
          </Box>
        )}

        {error && (
          <Alert severity="error" sx={{ mb: 3 }}>
            {error}
          </Alert>
        )}

        {!loading && !error && users.length === 0 && (
          <Alert severity="info">No users found.</Alert>
        )}

        {!loading && !error && users.length > 0 && (
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: {
                xs: '1fr',
                sm: 'repeat(2, 1fr)',
                md: 'repeat(3, 1fr)',
              },
              gap: 3,
            }}
          >
            {users.map((user) => (
              <Box key={user.id}>
                <UserCard
                  user={user}
                  onEdit={handleEditUser}
                  onDelete={handleDeleteUser}
                  onSelect={handleSelectUser}
                />
              </Box>
            ))}
          </Box>
        )}

        {selectedUser && (
          <UserDetailsModal
            open={!!selectedUser}
            user={selectedUser}
            onClose={handleCloseModal}
          />
        )}

        <UserForm
          open={isFormOpen}
          user={editingUser}
          onClose={closeForm}
          onSubmit={handleFormSubmit}
          isEdit={!!editingUser}
        />

        <Backdrop
          sx={{ color: '#fff', zIndex: (theme) => theme.zIndex.drawer + 1 }}
          open={operationLoading}
        >
          <CircularProgress color="inherit" />
        </Backdrop>

        <Snackbar
          open={snackbar.open}
          autoHideDuration={3000}
          onClose={closeSnackbar}
          anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
          sx={{
            '& .MuiSnackbarContent-root': {
              background: 'rgba(26, 31, 58, 0.95)',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(100, 255, 218, 0.3)',
              borderRadius: '12px',
              boxShadow: '0 8px 32px rgba(100, 255, 218, 0.25)',
            },
          }}
        >
          <Alert 
            onClose={closeSnackbar} 
            severity="success"
            variant="filled"
            sx={{ 
              width: '100%',
              background: 'linear-gradient(135deg, rgba(100, 255, 218, 0.15) 0%, rgba(187, 134, 252, 0.15) 100%)',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(100, 255, 218, 0.3)',
              borderRadius: '12px',
              color: '#64ffda',
              fontWeight: 500,
              '& .MuiAlert-icon': {
                color: '#64ffda',
              },
              '& .MuiIconButton-root': {
                color: '#64ffda',
                '&:hover': {
                  background: 'rgba(100, 255, 218, 0.2)',
                },
              },
            }}
          >
            {snackbar.message}
          </Alert>
        </Snackbar>

        <Dialog
          open={deleteDialog.open}
          onClose={closeDeleteDialog}
          maxWidth="xs"
          fullWidth
        >
          <DialogTitle sx={{ pb: 2 }}>
            Confirm Delete
          </DialogTitle>
          <DialogContent>
            <DialogContentText>
              Are you sure you want to delete <strong>{deleteDialog.user?.name}</strong>? This action cannot be undone.
            </DialogContentText>
          </DialogContent>
          <DialogActions sx={{ px: 3, pb: 3, pt: 2 }}>
            <Button 
              onClick={closeDeleteDialog}
              variant="outlined"
            >
              Cancel
            </Button>
            <Button 
              onClick={handleConfirmDelete} 
              variant="contained" 
              color="error"
            >
              Delete
            </Button>
          </DialogActions>
        </Dialog>
      </Container>
    </Box>
  )
}
