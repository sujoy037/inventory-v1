import React, { useEffect, useState } from 'react';
import {
  Table, TableBody, TableCell, TableContainer, TableHead,
  useMediaQuery, Button,
  TableRow, Paper, IconButton, Typography, CircularProgress, Box,
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import api from '../../../api';
import { useTheme } from '@mui/material/styles';
import { useNavigate } from 'react-router-dom';



const InventoryVendorList = ({ onEdit }) => {
  const [vendors, setVendors] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('sm'));
  useEffect(() => {
    const fetchVendors = async () => {
      setIsLoading(true);
      setError('');
      try {
        const token = localStorage.getItem('authToken');
        if (!token) {
          setError('Authentication token is missing. Please log in again.');
          setIsLoading(false);
          return;
        }

        const response = await api.get('/vendors', {
          headers: { Authorization: `Bearer ${token}` },
        });

        setVendors(response.data || []);
      } catch (err) {
        console.error('Error fetching vendors:', err);
        setError('Error fetching vendors.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchVendors();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this vendor?')) return;
    try {
      const token = localStorage.getItem('authToken');
      await api.delete(`/vendors/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      // Remove deleted vendor from list
      setVendors((prev) => prev.filter(vendor => vendor.id !== id));
    } catch (err) {
      console.error('Error deleting vendor:', err);
      alert('Failed to delete vendor.');
    }
  };

  if (isLoading) {
    return (
      <Box sx={{ textAlign: 'center', mt: 4 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Typography color="error" align="center" sx={{ mt: 4 }}>
        {error}
      </Typography>
    );
  }

  return (
    <>
     <Box
          sx={{
            marginTop: 2,
            padding: isSmallScreen ? 3 : 10,
            borderRadius: '10px',
            boxShadow: '0px 4px 10px rgba(34, 2, 2, 0.1)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
            
            display: 'flex',
            flexDirection: isSmallScreen ? 'column' : 'row',
            gap: 4,
            alignItems: 'center',
          }}
        >

          <Box
            sx={{
              width: isSmallScreen ? '100%' : '50%',
              display: 'flex',
              justifyContent: 'center',
            }}
          >
           
          </Box>
          <Box
            sx={{
              width: isSmallScreen ? '100%' : '50%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}
          >





            <Typography variant="h5" gutterBottom sx={{ color: 'blue' }}>
              Vendor List
            </Typography>

            <TableContainer component={Paper}>
              <Table aria-label="vendors table">
                <TableHead>
                  <TableRow>
                    <TableCell>ID</TableCell>
                    <TableCell>Name</TableCell>
                    <TableCell>Contact Email</TableCell>
                    <TableCell>Phone Number</TableCell>
                    <TableCell align="right">Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {vendors.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={5} align="center">
                        No vendors found.
                      </TableCell>
                    </TableRow>
                  ) : (
                    vendors.map(({ id, name, contact_email, phone_number }) => (
                      <TableRow key={id}>
                        <TableCell>{id}</TableCell>
                        <TableCell>{name}</TableCell>
                        <TableCell>{contact_email}</TableCell>
                        <TableCell>{phone_number || '-'}</TableCell>
                        <TableCell align="right">
                          <IconButton
                            color="primary"
                            size="small"
                            onClick={() => onEdit && onEdit({ id, name, contact_email, phone_number })}
                          >
                            <EditIcon />
                          </IconButton>
                          <IconButton
                            color="error"
                            size="small"
                            onClick={() => handleDelete(id)}
                          >
                            <DeleteIcon />
                          </IconButton>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </TableContainer>




          </Box>
        </Box>
    </>
  );
};

export default InventoryVendorList;
