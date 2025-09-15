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
} from '@mui/material';
import api from '../../../../api';

const RequestNewAssetsApproval = () => {
  const [assets, setAssets] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Pagination
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  useEffect(() => {
    const fetchAssets = async () => {
      setLoading(true);
      setError('');
      try {
        const token = localStorage.getItem('authToken');
        const response = await api.get('/total-assigned-assets', {
          headers: { Authorization: `Bearer ${token}` },
        });
        setAssets(response.data?.data || []);
      } catch (err) {
        setError('Failed to fetch assets.');
      } finally {
        setLoading(false);
      }
    };

    fetchAssets();
  }, []);

  const handleApprove = (id) => {
    // handle approve action here, e.g. API call
    alert(`Approved asset with id: ${id}`);
  };

  const handleReject = (id) => {
    // handle reject action here, e.g. API call
    alert(`Rejected asset with id: ${id}`);
  };

  const handleChangePage = (_, newPage) => setPage(newPage);
  const handleChangeRowsPerPage = (e) => {
    setRowsPerPage(parseInt(e.target.value, 10));
    setPage(0);
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4 }}>
      <Paper sx={{ p: 4 }}>
        <Typography variant="h6" mb={2}>Item Approval List</Typography>

        {loading ? (
          <Box display="flex" justifyContent="center" mt={3}>
            <CircularProgress />
          </Box>
        ) : error ? (
          <Typography color="error">{error}</Typography>
        ) : assets.length === 0 ? (
          <Typography>No items found.</Typography>
        ) : (
          <>
            <Table>
              <TableHead>
                <TableRow sx={{ backgroundColor: 'blue' }}>
                  <TableCell sx={{ color: 'white' }}>Item List</TableCell>
                  <TableCell sx={{ color: 'white' }}>Approval</TableCell>
                  <TableCell sx={{ color: 'white' }}>Non-Approval</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {assets.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((asset) => (
                  <TableRow key={asset.assignment_id}>
                    <TableCell>{asset.asset_tag}</TableCell>
                    <TableCell>
                      <Button
                        variant="contained"
                        color="success"
                        onClick={() => handleApprove(asset.assignment_id)}
                      >
                        Approve
                      </Button>
                    </TableCell>
                    <TableCell>
                      <Button
                        variant="contained"
                        color="error"
                        onClick={() => handleReject(asset.assignment_id)}
                      >
                        Reject
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>

            <TablePagination
              rowsPerPageOptions={[5, 10, 25]}
              component="div"
              count={assets.length}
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

export default RequestNewAssetsApproval;
