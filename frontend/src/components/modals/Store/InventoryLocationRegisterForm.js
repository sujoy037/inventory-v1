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
import AddLocationIcon from '@mui/icons-material/AddLocation';
import { useTheme } from '@mui/material/styles';
import { useNavigate } from 'react-router-dom';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';


const InventoryLocationForm = () => {
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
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
                '/create-location', // Your API endpoint for location creation
                { name, description },
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            setSuccessMessage('Location created successfully.');
            setErrorMessage('');
            setName('');
            setDescription('');
        } catch (error) {
            setErrorMessage(error.response?.data?.error || 'Error creating location');
            setSuccessMessage('');
            console.error('Create location error:', error);
        }
    };

    return (
        <>
            <Paper
                sx={{
                    padding: 1,
                    maxWidth: 400,
                    width: '50%',
                    borderRadius: '12px',
                    boxShadow: '0px 4px 15px rgba(0, 0, 0, 0.15)',
                    background: 'rgba(255, 255, 255, 0.95)',
                }}
            >
                <Box textAlign="center" mb={2}>
                    <AddLocationIcon sx={{ marginRight: 2, color: '#1976D2', fontSize: 40 }} />
                    <Typography variant="h6" color="#1976D2" fontWeight="bold">
                        Add Store Location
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
                            label="Location Name"
                            variant="outlined"
                            fullWidth
                            size="small"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                        />
                        <TextField
                            label="Description"
                            variant="outlined"
                            fullWidth
                            size="small"
                            multiline
                            minRows={3}
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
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
                            Save Location
                        </Button>
                    </Box>
                </form>

            </Paper>
        </>
    );
};

export default InventoryLocationForm;
