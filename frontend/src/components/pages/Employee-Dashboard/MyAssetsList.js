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
import api from '../../../api';
import { jwtDecode } from 'jwt-decode';

const MyAssetsList = () => {
  const [assets, setAssets] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  useEffect(() => {
    const fetchMyAssets = async () => {
      setLoading(true);
      setError('');

      try {
        const token = localStorage.getItem('authToken');
        if (!token) throw new Error('No token found');

        const decoded = jwtDecode(token);
        const hrmsCode = decoded?.hrmsCode?.trim();

        if (!hrmsCode) throw new Error('HRMS code missing in token');

        const response = await api.get('/user-assignments', {
          headers: { Authorization: `Bearer ${token}` },
        });

        const allAssignments = Array.isArray(response.data)
          ? response.data
          : response.data?.data || [];

        const userAssets = allAssignments.filter(
          (a) => a.hrms_id?.trim() === hrmsCode
        );

        setAssets(userAssets);
      } catch (err) {
        console.error(err);
        setError('Failed to fetch your assigned assets.');
      } finally {
        setLoading(false);
      }
    };

    fetchMyAssets();
  }, []);

  const handleChangePage = (_, newPage) => setPage(newPage);

  const handleChangeRowsPerPage = (e) => {
    setRowsPerPage(parseInt(e.target.value, 10));
    setPage(0);
  };

  const handleRelease = async (assignmentId) => {
    try {
      const token = localStorage.getItem('authToken');

      await api.put(
        `/assets/release/${assignmentId}`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );

      // 🔁 Update the released asset status and returned_on in local state
      setAssets((prev) =>
        prev.map((asset) =>
          asset.assignment_id === assignmentId
            ? { ...asset, status: 'Released', returned_on: new Date().toISOString().split('T')[0] }
            : asset
        )
      );
    } catch (error) {
      console.error('Release failed:', error);
      alert('Failed to release asset. Please try again.');
    }
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4 }}>
      <Paper sx={{ p: 4 }}>
        <Typography variant="h6" mb={2}>
          My Assigned Assets
        </Typography>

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
      <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Username</TableCell>
      <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>HRMS ID</TableCell>
      <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Category</TableCell>
      <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Subcategory</TableCell>
      <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Date Assigned</TableCell>
      <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Status</TableCell>
      <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Actions</TableCell>
    </TableRow>
  </TableHead>

  <TableBody>
    {assets
      .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
      .map((asset) => {
        const isReleased = asset.status === 'Released';

        return (
          <TableRow key={asset.assignment_id}>
            <TableCell>{asset.asset_tag}</TableCell>
            <TableCell>{asset.user_name || '-'}</TableCell>
            <TableCell>{asset.hrms_id || '-'}</TableCell>
            <TableCell>{asset.category_name || '-'}</TableCell>
            <TableCell>{asset.subcategory_name || '-'}</TableCell>
            <TableCell>{asset.assigned_on || '-'}</TableCell>
            <TableCell>
              <Typography
                color={isReleased ? 'green' : 'primary'}
                fontWeight={isReleased ? 'bold' : 'normal'}
              >
                {asset.status || '-'}
              </Typography>
            </TableCell>
            <TableCell>
              <Button
                variant="contained"
                color={isReleased ? 'success' : 'secondary'}
                size="small"
                onClick={() => handleRelease(asset.assignment_id)}
                disabled={isReleased}
              >
                {isReleased ? 'Released' : 'Release'}
              </Button>
            </TableCell>
          </TableRow>
        );
      })}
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

export default MyAssetsList;
