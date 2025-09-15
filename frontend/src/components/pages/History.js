// src/components/pages/HistoryPage.js
import React, { useEffect, useState } from 'react';
import { Typography, Paper, List, ListItem, ListItemText, CircularProgress, Box } from '@mui/material';
import api from '../../api'; // ✅ Adjust path if needed

const HistoryPage = () => {
  const [historyData, setHistoryData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const token = localStorage.getItem('authToken');
        const response = await api.get('/history', {
          headers: { Authorization: `Bearer ${token}` },
        });
        setHistoryData(response.data || []);
      } catch (error) {
        console.error('Error fetching history:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();
  }, []);

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" mt={4}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Paper sx={{ padding: 4, marginTop: 4, maxWidth: 800, margin: 'auto' }}>
      <Typography variant="h5" gutterBottom>
        Asset Assignment History
      </Typography>
      <List>
        {historyData.length > 0 ? (
          historyData.map((item, index) => (
            <ListItem key={index} divider>
              <ListItemText
                primary={`Asset: ${item.asset_tag || 'N/A'} - Assigned to: ${item.assigned_to || 'N/A'}`}
                secondary={`Date: ${new Date(item.assigned_on).toLocaleDateString()}`}
              />
            </ListItem>
          ))
        ) : (
          <Typography>No history records available.</Typography>
        )}
      </List>
    </Paper>
  );
};

export default HistoryPage;
