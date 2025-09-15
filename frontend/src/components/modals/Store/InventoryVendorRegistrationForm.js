import React, { useState } from 'react';
import {
  TextField,
  Button,
  Box,
  Typography,
  Container,
  Paper,
  useMediaQuery,
} from '@mui/material';

import api from '../../../api';
import { useTheme } from '@mui/material/styles';
import { useNavigate } from 'react-router-dom';
import PeopleIcon from '@mui/icons-material/People';

const InventoryVendorRegistratiion = () => {
  const [name, setName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const navigate = useNavigate();
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('sm'));
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem('authToken');
      if (!token) {
        setErrorMessage('Authentication token missing. Please log in.');
        return;
      }

      await api.post(
        '/create-vendor', // Your vendor API endpoint
        {
          name,
          contact_email: contactEmail,
          phone_number: phoneNumber,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setSuccessMessage('Vendor created successfully.');
      setErrorMessage('');
      setName('');
      setContactEmail('');
      setPhoneNumber('');
    } catch (error) {
      setErrorMessage(error.response?.data?.error || 'Error creating vendor');
      setSuccessMessage('');
      console.error('Create vendor error:', error);
    }
  };

  return (
    <>
    
                  <Box textAlign="center" mb={2}>
                    <PeopleIcon sx={{ marginRight: 2, color: '#1976D2', fontSize: 40 }} />
                    <Typography variant="h6" color="#1976D2" fontWeight="bold">
                      Register Vendor
                    </Typography>
                  </Box>

                  {errorMessage && (
                    <Typography variant="body2" color="error" align="center">
                      {errorMessage}
                    </Typography>
                  )}
                  {successMessage && (
                    <Typography variant="body2" color="green" align="center">
                      {successMessage}
                    </Typography>
                  )}

                  <form onSubmit={handleSubmit}>
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                      <TextField
                        label="Vendor Name"
                        variant="outlined"
                        fullWidth
                        size="small"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                      />
                      <TextField
                        label="Contact Email"
                        variant="outlined"
                        fullWidth
                        size="small"
                        type="email"
                        value={contactEmail}
                        onChange={(e) => setContactEmail(e.target.value)}
                        required
                      />
                      <TextField
                        label="Phone Number"
                        variant="outlined"
                        fullWidth
                        size="small"
                        value={phoneNumber}
                        onChange={(e) => setPhoneNumber(e.target.value)}
                      />

                      <Button
                        type="submit"
                        fullWidth
                        variant="contained"
                        sx={{
                          background: 'linear-gradient(to right, #1976D2, #0D47A1)',
                          color: 'white',
                          fontSize: '14px',
                          borderRadius: '8px',
                          '&:hover': {
                            background: 'linear-gradient(to right, #1565C0, #0D47A1)',
                          },
                        }}
                      >
                        Save Vendor
                      </Button>
                    </Box>
                  </form>
                
    </>
  );
};

export default InventoryVendorRegistratiion;
