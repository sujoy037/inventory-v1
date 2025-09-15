import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Paper,
  Typography,
  CircularProgress,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  TablePagination,
} from '@mui/material';
import api from '../../../../api';

const ReleasedAssetsList = () => {
  const [releasedAssets, setReleasedAssets] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  useEffect(() => {
    const fetchReleasedAssets = async () => {
      setLoading(true);
      setError('');
      try {
        const token = localStorage.getItem('authToken');
        if (!token) throw new Error('No token found');

        const response = await api.get('/user-assignments/released', {
          headers: { Authorization: `Bearer ${token}` },
        });

        setReleasedAssets(response.data);
      } catch (err) {
        console.error(err);
        setError('Failed to fetch released assets.');
      } finally {
        setLoading(false);
      }
    };

    fetchReleasedAssets();
  }, []);

  const handleChangePage = (_, newPage) => setPage(newPage);
  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4 }}>
      <Paper sx={{ p: 4 }}>
        <Typography variant="h6" mb={2}>
          Released Assets
        </Typography>

        {loading ? (
          <Box display="flex" justifyContent="center" mt={3}>
            <CircularProgress />
          </Box>
        ) : error ? (
          <Typography color="error">{error}</Typography>
        ) : releasedAssets.length === 0 ? (
          <Typography>No released assets found.</Typography>
        ) : (
          <>
            <Table>
              <TableHead>
                <TableRow sx={{ backgroundColor: '#1976d2' }}>
                  <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Asset Tag</TableCell>
                  <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Category</TableCell>
                  <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Subcategory</TableCell>
                  <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>HRMS ID</TableCell>
                  <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>User Name</TableCell>
                  <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Date Assigned</TableCell>
                  <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Date Released</TableCell>
                  <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Office</TableCell>
                  <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Status</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {releasedAssets
                  .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                  .map((asset) => (
                    <TableRow key={asset.assignment_id}>
                      <TableCell>{asset.asset_tag}</TableCell>
                      <TableCell>{asset.category_name || '-'}</TableCell>
                      <TableCell>{asset.subcategory_name || '-'}</TableCell>
                      <TableCell>{asset.hrms_id || '-'}</TableCell>
                      <TableCell>{asset.user_name || '-'}</TableCell>
                      <TableCell>{asset.assigned_on || '-'}</TableCell>
                      <TableCell>{asset.returned_on || '-'}</TableCell>
                      <TableCell>{asset.office_nm || '-'}</TableCell>
                      <TableCell>
                        <Typography color="green" fontWeight="bold">
                          {asset.status}
                        </Typography>
                      </TableCell>
                    </TableRow>
                  ))}
              </TableBody>
            </Table>

            <TablePagination
              rowsPerPageOptions={[5, 10, 25]}
              component="div"
              count={releasedAssets.length}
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

export default ReleasedAssetsList;
