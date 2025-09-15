import React, { useState } from 'react';
import {
    TextField,
    Button,
    Box,
    Typography,
    Container,
    useMediaQuery,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import api from '../../../api';
import CategoryIcon from '@mui/icons-material/Category';
import { useTheme } from '@mui/material/styles';



const InventoryCategoryRegistraion = () => {
    const [name, setName] = useState('');
    const [errorMessage, setErrorMessage] = useState('');
    const [successMessage, setSuccessMessage] = useState('');
    const navigate = useNavigate();
    const theme = useTheme();
    const isSmallScreen = useMediaQuery(theme.breakpoints.down('sm'));

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const token = localStorage.getItem('authToken');  // Get token here

            await api.post(
                '/create-category',
                { name },
                {
                    headers: {
                        Authorization: `Bearer ${token}`,  // Send token in headers
                    },
                }
            );

            setSuccessMessage('Category created successfully.');
            setName('');
            setErrorMessage('');
        } catch (error) {
            console.error(error);
            setErrorMessage(error.response?.data?.message || 'Error creating category');
            setSuccessMessage('');
        }
    };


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
                        width: isSmallScreen ? '50%' : '50%',
                        display: 'flex',
                        justifyContent: 'center',
                    }}
                >

                </Box>
                
                <Box
                    sx={{
                        width: isSmallScreen ? '50%' : '50%',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                    }}
                >

                    <Container maxWidth="sm" sx={{ mt: 4 }}>
                        <Box
                            sx={{
                                width: isSmallScreen ? '50%' : '50%',
                                display: 'flex',
                                justifyContent: 'center',
                            }}
                        >

                        </Box>
                        <Box
                            sx={{
                                width: isSmallScreen ? '50%' : '50%',
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                            }}
                        ></Box>
                        <Box textAlign="center" mb={2} display="flex" alignItems="center" justifyContent="center">
                            <CategoryIcon sx={{ marginRight: 2, color: '#1976D2', fontSize: 40 }} />
                            <Typography variant="h6" color="#1976D2" fontWeight="bold">
                                Create Category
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
                                    label="Category Name"
                                    variant="outlined"
                                    fullWidth
                                    size="small"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    required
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
                                    Save Category
                                </Button>
                            </Box>
                        </form>
                    </Container>
                </Box>
            </Box>

        </>
    );
};

export default InventoryCategoryRegistraion;
