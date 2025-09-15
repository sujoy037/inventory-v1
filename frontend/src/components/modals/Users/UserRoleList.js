import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Paper,
  Typography,
  Button,
  CircularProgress,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  TablePagination,
  IconButton,
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import api from '../../../api';

const UserRoleList = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Pagination states
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  const fetchData = async () => {
    setLoading(true);
    setError('');
    try {
      const token = localStorage.getItem('authToken');
      if (!token) throw new Error('No token found. Please log in again.');

      const response = await api.get('/user-roles-status', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      // Handle different possible data formats
      const resultData = Array.isArray(response.data)
        ? response.data
        : response.data?.data || [];
      console.log(resultData)
      setData(resultData);
    } catch (err) {
      console.error(err);
      setError('Failed to fetch user role status data.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleEdit = (usr_cd, role_cd) => {
    console.log(`Edit user: ${usr_cd}, role: ${role_cd}`);
  };

  const handleDelete = (usr_cd, role_cd) => {
    console.log(`Delete user: ${usr_cd}, role: ${role_cd}`);
  };

  const handleChangePage = (_, newPage) => setPage(newPage);

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4 }}>
      <Paper sx={{ p: 4 }}>
        <Typography variant="h6" mb={2}>
          User Roles and Status
        </Typography>

        {loading ? (
          <Box display="flex" justifyContent="center" mt={3}>
            <CircularProgress />
          </Box>
        ) : error ? (
          <Typography color="error">{error}</Typography>
        ) : data.length === 0 ? (
          <Typography>No user roles found.</Typography>
        ) : (
          <>
            <Table>
              <TableHead>
                <TableRow sx={{ backgroundColor: '#1976d2' }}>
                  <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>User Code</TableCell>
                  <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Role Code</TableCell>
                  <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Status Code</TableCell>
                  <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Charge Code</TableCell>
                  <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {data
                  .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                  .map((row) => (
                    <TableRow key={`${row.usr_cd}-${row.role_cd}`}>
                      <TableCell>{row.usr_cd || '-'}</TableCell>
                      <TableCell>{row.role_cd || '-'}</TableCell>
                      <TableCell>{row.status_cd || '-'}</TableCell>
                      <TableCell>{row.charge_cd || '-'}</TableCell>
                      <TableCell>
                        <Button
                          variant="contained"
                          color="primary"
                          size="small"
                          sx={{ mr: 1 }}
                          onClick={() => handleEdit(row.usr_cd, row.role_cd)}
                        >
                          Edit
                        </Button>
                        <Button
                          variant="contained"
                          color="secondary"
                          size="small"
                          onClick={() => handleDelete(row.usr_cd, row.role_cd)}
                        >
                          Delete
                        </Button>
                      </TableCell>


                    </TableRow>
                  ))}
              </TableBody>
            </Table>

            <TablePagination
              rowsPerPageOptions={[5, 10, 25]}
              component="div"
              count={data.length}
              rowsPerPage={rowsPerPage}
              page={page}
              onPageChange={handleChangePage}
              onRowsPerPageChange={handleChangeRowsPerPage}
            />
          </>
        )}
      </Paper>
    </Container>
  );
};

export default UserRoleList;
