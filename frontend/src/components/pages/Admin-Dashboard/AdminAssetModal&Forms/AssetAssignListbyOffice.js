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

const AssetsAssignListbyOffice = () => {
  const [assets, setAssets] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  // Pagination
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  useEffect(() => {
    const fetchUserAssets = async () => {
      setLoading(true);
      setError('');
      try {
        const token = localStorage.getItem('authToken');
        // Assuming API returns assets assigned only to logged in user
        const response = await api.get('/user/assigned-assets', {
          headers: { Authorization: `Bearer ${token}` },
        });
        setAssets(response.data?.data || []);
      } catch (err) {
        setError('Failed to fetch your assigned assets.');
      } finally {
        setLoading(false);
      }
    };

    fetchUserAssets();
  }, []);

  const handleChangePage = (_, newPage) => setPage(newPage);
  const handleChangeRowsPerPage = (e) => {
    setRowsPerPage(parseInt(e.target.value, 10));
    setPage(0);
  };

  // Placeholder for release action
  const handleRelease = async (assignmentId) => {
    try {
      const token = localStorage.getItem('authToken');
      // Call release endpoint - replace with your API
      await api.post(
        `/assets/release/${assignmentId}`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      // Remove released asset from list
      setAssets((prev) => prev.filter((a) => a.assignment_id !== assignmentId));
    } catch (err) {
      alert('Failed to release asset. Try again.');
    }
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4 }}>
      <Paper sx={{ p: 4 }}>
        <Typography variant="h6" mb={2}>Your Assigned Assets</Typography>

        {loading ? (
          <Box display="flex" justifyContent="center" mt={3}>
            <CircularProgress />
          </Box>
        ) : error ? (
          <Typography color="error">{error}</Typography>
        ) : assets.length === 0 ? (
          <Typography>No assigned assets found.</Typography>
        ) : (
          <>
            <Table>
              <TableHead>
                <TableRow sx={{ backgroundColor: '#1976d2' }}>
                  <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Asset Tag</TableCell>
                  <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Category</TableCell>
                  <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Subcategory</TableCell>
                  <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Date Assigned</TableCell>
                  <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Status</TableCell>
                  <TableCell sx={{ color: 'white', fontWeight: 'bold', width: 120 }}>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {assets.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((asset) => (
                  <TableRow key={asset.assignment_id}>
                    <TableCell>{asset.asset_tag}</TableCell>
                    <TableCell>{asset.category_name}</TableCell>
                    <TableCell>{asset.subcategory_name}</TableCell>
                    <TableCell>{asset.assignment_date}</TableCell>
                    <TableCell>{asset.status_cd}</TableCell>
                    <TableCell>
                      <Button
                        variant="contained"
                        color="secondary"
                        size="small"
                        onClick={() => handleRelease(asset.assignment_id)}
                      >
                        Release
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

export default AssetsAssignListbyOffice;
