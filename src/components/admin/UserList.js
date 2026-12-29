import React, { useState } from "react";
import {
  Alert, Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, IconButton,
  Paper, Stack, Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  Tooltip, Typography,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import ConfirmDialog from "../common/ConfirmDialog";
import DataState from "../common/DataState";
import DateField from "../common/DateField";
import RoleFilter from "../common/RoleFilter";
import useFetch from "../../hooks/useFetch";
import { errorMessage } from "../../services/api";
import { getUser } from "../../services/session";
import { deleteUser, getUsers } from "../../services/userService";
import { formatDate, isInRange } from "../../utils/dates";

const PAGE_SIZE = 10;

const UserList = () => {
  const { data: users, loading, error, reload } = useFetch(getUsers);
  const [role, setRole] = useState("");
  const [day, setDay] = useState("");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [selected, setSelected] = useState(null);
  const [toDelete, setToDelete] = useState(null);
  const [actionError, setActionError] = useState("");

  const filtered = users.filter(
    (u) => (!role || u.role === role) && isInRange(u.createdAt, day, day)
  );

  const handleDelete = async () => {
    const { _id } = toDelete;
    setToDelete(null);
    setActionError("");
    try {
      await deleteUser(_id);
      reload();
    } catch (err) {
      setActionError(errorMessage(err, "Unable to delete the user."));
    }
  };

  return (
    <Paper elevation={3} sx={{ p: { xs: 2, md: 4 }, borderRadius: 3 }}>
      <Typography variant="h5" component="h2" fontWeight="bold" mb={3}>
        Users
      </Typography>
      <Stack direction={{ xs: "column", sm: "row" }} spacing={2} mb={3}>
        <RoleFilter value={role} onChange={setRole} />
        <DateField label="Created on" value={day} onChange={setDay} />
      </Stack>
      {actionError && <Alert severity="error" sx={{ mb: 2 }}>{actionError}</Alert>}

      <DataState loading={loading} error={error} onRetry={reload}>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Name</TableCell>
                <TableCell>Email</TableCell>
                <TableCell>Role</TableCell>
                <TableCell align="right">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filtered.slice(0, visibleCount).map((user) => (
                <TableRow key={user._id} hover>
                  <TableCell>{user.name}</TableCell>
                  <TableCell>{user.email}</TableCell>
                  <TableCell>{user.role}</TableCell>
                  <TableCell align="right">
                    <Button size="small" onClick={() => setSelected(user)}>Details</Button>
                    {user._id !== getUser()?.id && (
                      <Tooltip title="Delete user">
                        <IconButton
                          color="error"
                          aria-label={`Delete ${user.name}`}
                          onClick={() => setToDelete(user)}
                        >
                          <DeleteIcon />
                        </IconButton>
                      </Tooltip>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
        {filtered.length === 0 && (
          <Typography variant="body2" color="text.secondary" textAlign="center" mt={3}>
            No users match the filter criteria.
          </Typography>
        )}
        {filtered.length > visibleCount && (
          <Box textAlign="center" mt={3}>
            <Button variant="outlined" onClick={() => setVisibleCount((n) => n + PAGE_SIZE)}>
              Show More
            </Button>
          </Box>
        )}
      </DataState>

      <Dialog open={Boolean(selected)} onClose={() => setSelected(null)} fullWidth maxWidth="sm">
        <DialogTitle>User Details</DialogTitle>
        <DialogContent dividers>
          {selected && (
            <Stack spacing={2}>
              <Typography><strong>Name:</strong> {selected.name}</Typography>
              <Typography><strong>Email:</strong> {selected.email}</Typography>
              <Typography><strong>Phone:</strong> {selected.phoneNumber}</Typography>
              <Typography><strong>Country:</strong> {selected.country}</Typography>
              <Typography><strong>Role:</strong> {selected.role}</Typography>
              <Typography><strong>Created on:</strong> {formatDate(selected.createdAt)}</Typography>
            </Stack>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setSelected(null)} variant="outlined">Close</Button>
        </DialogActions>
      </Dialog>

      <ConfirmDialog
        open={Boolean(toDelete)}
        title="Delete this user?"
        message={`${toDelete?.name} will be permanently deleted.`}
        onCancel={() => setToDelete(null)}
        onConfirm={handleDelete}
      />
    </Paper>
  );
};

export default UserList;
