import React, { useEffect, useState } from 'react';
import {
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
    Button,
    Typography,
    CircularProgress,
    Box,
    useMediaQuery,
} from '@mui/material';
import api from '../../../api';
import { useTheme } from '@mui/material/styles';
import { useNavigate } from 'react-router-dom';




const InventorySubcategoryList = () => {
    const [subcategories, setSubcategories] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();
    const theme = useTheme();
    const isSmallScreen = useMediaQuery(theme.breakpoints.down('sm'));


    const fetchSubcategories = async () => {
        setLoading(true);
        setError('');
        try {
            const token = localStorage.getItem('authToken');
            if (!token) throw new Error('Authentication token missing. Please login.');

            const res = await api.get('/subcategory', {
                headers: { Authorization: `Bearer ${token}` },
            });

            setSubcategories(res.data || []);
        } catch (err) {
            setError(err.message || 'Failed to fetch subcategories');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchSubcategories();
    }, []);

    const handleEdit = (id) => {
        // implement edit functionality, e.g. navigate to edit page
        console.log('Edit subcategory', id);
    };

    const handleDelete = (id) => {
        // implement delete functionality
        console.log('Delete subcategory', id);
    };

    if (loading) {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center', marginTop: 4 }}>
                <CircularProgress />
            </Box>
        );
    }

    if (error) {
        return (
            <Typography color="error" align="center" mt={4}>
                {error}
            </Typography>
        );
    }

    if (subcategories.length === 0) {
        return (
            <Typography align="center" mt={4}>
                No subcategories found.
            </Typography>
        );
    }

    return (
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
            <TableContainer component={Paper} sx={{ maxWidth: 800, margin: 'auto', mt: 4 }}>
                <Typography variant="h6" sx={{
                    padding: 2, textAlign: 'center', backgroundColor: 'blue',
                    color: 'white',
                }}>
                    Subcategory List
                </Typography>

                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>Subcategory Name</TableCell>
                            <TableCell>Category Name</TableCell>
                            <TableCell align="right">Actions</TableCell>
                        </TableRow>
                    </TableHead>

                    <TableBody>
                        {subcategories.map((subcat) => (
                            <TableRow key={subcat.id}>
                                <TableCell>{subcat.name}</TableCell>
                                <TableCell>{subcat.category?.name || '—'}</TableCell>
                                <TableCell align="right">
                                    <Button
                                        variant="outlined"
                                        size="small"
                                        onClick={() => handleEdit(subcat.id)}
                                        sx={{ mr: 1 }}
                                    >
                                        Edit
                                    </Button>
                                    <Button
                                        variant="outlined"
                                        color="error"
                                        size="small"
                                        onClick={() => handleDelete(subcat.id)}
                                    >
                                        Delete
                                    </Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
        </Box>
    );
};

export default InventorySubcategoryList;
