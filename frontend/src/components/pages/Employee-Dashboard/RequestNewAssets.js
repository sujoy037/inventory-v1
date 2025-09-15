import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Paper,
  Typography,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  TextField,
  CircularProgress,
} from '@mui/material';
import api from '../../../api';

const RequestNewAssets = () => {
  const [subcategories, setSubcategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [requestedQuantities, setRequestedQuantities] = useState({});
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchSubcategories = async () => {
      setLoading(true);
      try {
        const token = localStorage.getItem('authToken');
        const response = await api.get('/subcategory', {
          headers: { Authorization: `Bearer ${token}` },
        });
        setSubcategories(response.data || []);
      } catch (err) {
        setError('Failed to load subcategories');
      } finally {
        setLoading(false);
      }
    };

    fetchSubcategories();
  }, []);

  const handleQuantityChange = (id, value) => {
    if (value < 0) return; // prevent negative
    setRequestedQuantities((prev) => ({
      ...prev,
      [id]: value === '' ? '' : Number(value),
    }));
  };

  return (
    <Container maxWidth="md" sx={{ mt: 4 }}>
      <Paper sx={{ p: 4 }}>
        <Typography variant="h6" mb={3}>
          Request Assets by Subcategory
        </Typography>

        {loading ? (
          <Box display="flex" justifyContent="center" my={3}>
            <CircularProgress />
          </Box>
        ) : error ? (
          <Typography color="error">{error}</Typography>
        ) : subcategories.length === 0 ? (
          <Typography>No subcategories available</Typography>
        ) : (
          <Table>
            <TableHead>
              <TableRow sx={{ backgroundColor: '#1976d2' }}>
                <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>
                  Item Subcategory
                </TableCell>
                <TableCell sx={{ color: 'white', fontWeight: 'bold', width: 150 }}>
                  Quantity
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {subcategories.map((sub) => (
                <TableRow key={sub.id}>
                  <TableCell>{sub.name}</TableCell>
                  <TableCell>
                    <TextField
                      type="number"
                      size="small"
                      inputProps={{ min: 0 }}
                      value={requestedQuantities[sub.id] ?? ''}
                      onChange={(e) => handleQuantityChange(sub.id, e.target.value)}
                      sx={{ width: 100 }}
                    />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </Paper>
    </Container>
  );
};

export default RequestNewAssets;
