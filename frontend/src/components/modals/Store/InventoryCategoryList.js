import React, { useEffect, useState } from 'react';
import {
    Table, TableBody, TableCell, TableContainer, TableHead,
    TableRow, Paper, IconButton, Typography, CircularProgress, Box, useMediaQuery, Button,
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import api from '../../../api';
import { useTheme } from '@mui/material/styles';
import { useNavigate } from 'react-router-dom';

const InventoryCategoryList = ({ onEdit }) => {
    const navigate = useNavigate();
    const theme = useTheme();
    const isSmallScreen = useMediaQuery(theme.breakpoints.down('sm'));
    const [categories, setCategories] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');


    useEffect(() => {
        const fetchCategories = async () => {
            setIsLoading(true);
            setError('');
            try {
                const token = localStorage.getItem('authToken');
                if (!token) {
                    setError('Authentication token is missing. Please log in again.');
                    setIsLoading(false);
                    return;
                }

                const response = await api.get('/category', {
                    headers: { Authorization: `Bearer ${token}` },
                });

                setCategories(response.data || []);
            } catch (err) {
                console.error('Error fetching categories:', err);
                setError('Error fetching categories.');
            } finally {
                setIsLoading(false);
            }
        };

        fetchCategories();
    }, []);

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this category?')) return;
        try {
            const token = localStorage.getItem('authToken');
            await api.delete(`/category/${id}`, {
                headers: { Authorization: `Bearer ${token}` },
            });
            // Refresh list after delete
            setCategories((prev) => prev.filter(cat => cat.id !== id));
        } catch (err) {
            console.error('Error deleting category:', err);
            alert('Failed to delete category.');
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

                    <Typography variant="h5" gutterBottom>
                        Category List
                    </Typography>
                    <TableContainer component={Paper}>
                        <Table aria-label="categories table">
                            <TableHead>
                                <TableRow>
                                    <TableCell>ID</TableCell>
                                    <TableCell>Name</TableCell>
                                    <TableCell align="right">Actions</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {categories.length === 0 ? (
                                    <TableRow>
                                        <TableCell colSpan={3} align="center">
                                            No categories found.
                                        </TableCell>
                                    </TableRow>
                                ) : (
                                    categories.map(({ id, name }) => (
                                        <TableRow key={id}>
                                            <TableCell>{id}</TableCell>
                                            <TableCell>{name}</TableCell>
                                            <TableCell align="right">
                                                <IconButton
                                                    color="primary"
                                                    size="small"
                                                    onClick={() => onEdit && onEdit({ id, name })}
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

export default InventoryCategoryList;
