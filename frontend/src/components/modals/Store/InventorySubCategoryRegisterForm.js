import React, { useState, useEffect } from 'react';
import {
    TextField,
    Button,
    Box,
    Typography,
    Container,
    Paper,
    MenuItem,
    Select,
    InputLabel,
    FormControl,
    useMediaQuery,
} from '@mui/material';

import api from '../../../api';
import { useTheme } from '@mui/material/styles';
import { useNavigate } from 'react-router-dom';
import SubdirectoryArrowRightIcon from '@mui/icons-material/SubdirectoryArrowRight';

const InventorySubcategoryRegistration = () => {
    const [categories, setCategories] = useState([]);
    const [categoryId, setCategoryId] = useState('');
    const [subcategoryName, setSubcategoryName] = useState('');
    const [loadingCategories, setLoadingCategories] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');
    const [successMessage, setSuccessMessage] = useState('');
    const navigate = useNavigate();
    const theme = useTheme();
    const isSmallScreen = useMediaQuery(theme.breakpoints.down('sm'));
    // Fetch categories on mount
    useEffect(() => {
        const fetchCategories = async () => {
            setLoadingCategories(true);
            try {
                const token = localStorage.getItem('authToken');
                if (!token) throw new Error('Authentication token missing. Please login.');

                const res = await api.get('/category', {
                    headers: { Authorization: `Bearer ${token}` },
                });

                setCategories(res.data || []);
            } catch (error) {
                setErrorMessage(error.message || 'Failed to load categories');
            } finally {
                setLoadingCategories(false);
            }
        };

        fetchCategories();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!categoryId) {
            setErrorMessage('Please select a category.');
            return;
        }
        try {
            const token = localStorage.getItem('authToken');
            await api.post(
                '/crete-subcategory',
                { category_id: categoryId, name: subcategoryName },  // <-- use category_id here
                {
                    headers: { Authorization: `Bearer ${token}` },
                }
            );


            setSuccessMessage('Subcategory created successfully.');
            setErrorMessage('');
            setSubcategoryName('');
            setCategoryId('');
        } catch (error) {
            setErrorMessage(error.response?.data?.message || 'Error creating subcategory');
            setSuccessMessage('');
        }
    };

    return (
        <>
            <Box
                sx={{
                    marginTop: 2,
                    padding: isSmallScreen ? 1 : 5,
                    borderRadius: '10px',
                    boxShadow: '0px 4px 10px rgba(34, 2, 2, 0.1)',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    backgroundRepeat: 'no-repeat',

                    display: 'flex',
                    flexDirection: isSmallScreen ? 'column' : 'row',
                    gap: 1,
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
<Paper
                            sx={{
                                padding: 3,
                                maxWidth: 400,
                                width: '100%',
                                borderRadius: '12px',
                                boxShadow: '0px 4px 15px rgba(0, 0, 0, 0.15)',
                                background: 'rgba(255, 255, 255, 0.95)',
                            }}
                        >
                            <Box textAlign="center" mb={2}>
                                <SubdirectoryArrowRightIcon sx={{ marginRight: 2, color: '#1976D2', fontSize: 40 }} />
                                <Typography variant="h6" color="#1976D2" fontWeight="bold">
                                    Create Subcategory
                                </Typography>
                            </Box>

                            {errorMessage && (
                                <Typography variant="body2" color="error" align="center" mb={1}>
                                    {errorMessage}
                                </Typography>
                            )}
                            {successMessage && (
                                <Typography variant="body2" color="green" align="center" mb={1}>
                                    {successMessage}
                                </Typography>
                            )}

                            <form onSubmit={handleSubmit}>
                                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                                    <FormControl fullWidth size="small" required>
                                        <InputLabel id="category-label">Category</InputLabel>
                                        <Select
                                            labelId="category-label"
                                            id="category-select"
                                            value={categoryId}
                                            label="Category"
                                            onChange={(e) => setCategoryId(e.target.value)}
                                            disabled={loadingCategories}
                                        >
                                            {loadingCategories ? (
                                                <MenuItem value="">
                                                    <em>Loading...</em>
                                                </MenuItem>
                                            ) : categories.length === 0 ? (
                                                <MenuItem value="" disabled>
                                                    No categories found
                                                </MenuItem>
                                            ) : (
                                                categories.map((cat) => (
                                                    <MenuItem key={cat.id} value={cat.id}>
                                                        {cat.name}
                                                    </MenuItem>
                                                ))
                                            )}
                                        </Select>
                                    </FormControl>

                                    <TextField
                                        label="Subcategory Name"
                                        variant="outlined"
                                        fullWidth
                                        size="small"
                                        value={subcategoryName}
                                        onChange={(e) => setSubcategoryName(e.target.value)}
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
                                        Save Subcategory
                                    </Button>
                                </Box>
                            </form>
                        </Paper>









                </Box>
            </Box>

        </>
    );
};

export default InventorySubcategoryRegistration;
