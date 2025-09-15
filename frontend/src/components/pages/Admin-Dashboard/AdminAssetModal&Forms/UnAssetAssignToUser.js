import React, { useEffect, useState } from 'react';
import {
    Table, TableHead, TableRow, TableCell, TableBody, Paper, Typography, Box, CircularProgress
} from '@mui/material';
import api from '../../../../api';
import { jwtDecode } from 'jwt-decode'; // ✅ import jwt-decode

const UnAssetAssignToUser = () => {
    const [assignments, setAssignments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');




    useEffect(() => {
        const fetchAssignments = async () => {
            try {
                const token = localStorage.getItem('authToken');
                if (!token) {
                    setError('Unauthorized: No token found');
                    setLoading(false);
                    return;
                }

                const decoded = jwtDecode(token);
                const usr_cd = decoded?.userId;

                if (!usr_cd) {
                    setError('User code missing in token');
                    setLoading(false);
                    return;
                }

                const res = await api.get('/user-assignments', {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                });

                const allAssignments = res.data || [];

                // ✅ Filter by usr_cd AND status === 'Not Assigned'
                const userAssignments = allAssignments.filter(
                    (a) =>
                        a.usr_cd?.trim().toLowerCase() === usr_cd.trim().toLowerCase() &&
                        a.status?.toLowerCase() === 'not assigned'
                );

                setAssignments(userAssignments);
            } catch (err) {
                console.error('Failed to fetch assignments', err);
                setError('Failed to load assignments');
            } finally {
                setLoading(false);
            }
        };

        fetchAssignments();
    }, []);



    if (loading) {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
                <CircularProgress />
            </Box>
        );
    }

    if (error) {
        return <Typography color="error">{error}</Typography>;
    }

    return (
        <Paper sx={{ p: 3, mt: 4 }}>
            <Typography variant="h6" gutterBottom>
                Assigned Assets to Users
            </Typography>
            <Table>
                <TableHead>
                    <TableRow>
                        <TableCell>Assignment ID</TableCell>
                        <TableCell>Asset Tag</TableCell>
                        <TableCell>Category</TableCell>
                        <TableCell>Subcategory</TableCell>
                        <TableCell>User Name</TableCell>
                        <TableCell>HRMS ID</TableCell>
                        <TableCell>Status</TableCell>
                        <TableCell>Assigned On</TableCell>
                        <TableCell>Returned On</TableCell>
                        <TableCell>Office</TableCell>
                        <TableCell>Office Type</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {assignments.map((a) => (
                        <TableRow key={a.assignment_id}>
                            <TableCell>{a.assignment_id}</TableCell>
                            <TableCell>{a.asset_tag}</TableCell>
                            <TableCell>{a.category_name || '-'}</TableCell>
                            <TableCell>{a.subcategory_name || '-'}</TableCell>
                            <TableCell>{a.user_name}</TableCell>
                            <TableCell>{a.hrms_id}</TableCell>
                            <TableCell>{a.status}</TableCell>
                            <TableCell>{a.assigned_on}</TableCell>
                            <TableCell>{a.returned_on || '-'}</TableCell>
                            <TableCell>{a.office_nm || a.office_cd}</TableCell>
                            <TableCell>{a.office_type || '-'}</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </Paper>
    );
};

export default UnAssetAssignToUser





