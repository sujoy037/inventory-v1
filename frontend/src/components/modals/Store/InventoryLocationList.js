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



const InventoryLocationList = ({ onEdit }) => {
    const [locations, setLocations] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();
    const theme = useTheme();
    const isSmallScreen = useMediaQuery(theme.breakpoints.down('sm'));


    useEffect(() => {
        const fetchLocations = async () => {
            setIsLoading(true);
            setError('');
            try {
                const token = localStorage.getItem('authToken');
                if (!token) {
                    setError('Authentication token is missing. Please log in again.');
                    setIsLoading(false);
                    return;
                }

                const response = await api.get('/locations', {
                    headers: { Authorization: `Bearer ${token}` },
                });

                setLocations(response.data || []);
            } catch (err) {
                console.error('Error fetching locations:', err);
                setError('Error fetching locations.');
            } finally {
                setIsLoading(false);
            }
        };

        fetchLocations();
    }, []);

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this location?')) return;
        try {
            const token = localStorage.getItem('authToken');
            await api.delete(`/locations/${id}`, {
                headers: { Authorization: `Bearer ${token}` },
            });
            // Remove deleted location from list
            setLocations((prev) => prev.filter(loc => loc.id !== id));
        } catch (err) {
            console.error('Error deleting location:', err);
            alert('Failed to delete location.');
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
                    width: isSmallScreen ? '100%' : '50%',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                }}
            >






                <Typography variant="h5" gutterBottom>
                    Locations
                </Typography>
                <TableContainer component={Paper}>
                    <Table aria-label="locations table">
                        <TableHead>
                            <TableRow>
                                <TableCell>ID</TableCell>
                                <TableCell>Name</TableCell>
                                <TableCell>Description</TableCell>
                                <TableCell align="right">Actions</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {locations.length === 0 ? (
                                <TableRow>
                                    <TableCell colSpan={4} align="center">
                                        No locations found.
                                    </TableCell>
                                </TableRow>
                            ) : (
                                locations.map(({ id, name, description }) => (
                                    <TableRow key={id}>
                                        <TableCell>{id}</TableCell>
                                        <TableCell>{name}</TableCell>
                                        <TableCell>{description || '-'}</TableCell>
                                        <TableCell align="right">
                                            <IconButton
                                                color="primary"
                                                size="small"
                                                onClick={() => onEdit && onEdit({ id, name, description })}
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
        </>
    );
};

export default InventoryLocationList;
