import React, { useEffect, useState } from 'react';
import {
  Container, Paper, Typography, Box, FormControl, InputLabel, Select, MenuItem,
  Button, CircularProgress, Table, TableHead, TableRow, TableCell, TableBody
} from '@mui/material';
import api from '../../../api';
import { jwtDecode } from 'jwt-decode';

const InventoryAssetList = () => {
  const [filters, setFilters] = useState({
    category_id: '',
    subcategory_id: '',
    location_id: ''
  });

  const [categories, setCategories] = useState([]);
  const [subcategories, setSubcategories] = useState([]);
  const [locations, setLocations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [assets, setAssets] = useState([]);
  const [error, setError] = useState('');

  // Load dropdown data
  useEffect(() => {
    const fetchDropdownData = async () => {
      try {
        const token = localStorage.getItem('authToken');
        const headers = { Authorization: `Bearer ${token}` };

        const [catRes, subRes, locRes] = await Promise.all([
          api.get('/category', { headers }),
          api.get('/subcategory', { headers }),
          api.get('/locations', { headers })
        ]);

        setCategories(catRes.data);
        setSubcategories(subRes.data);
        setLocations(locRes.data);
      } catch (err) {
        console.error(err);
        setError('Failed to load dropdowns.');
      } finally {
        setLoading(false);
      }
    };

    fetchDropdownData();
  }, []);

  // Handle filter changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  // Submit filters to backend
  const handleSearch = async () => {
    setError('');
    setAssets([]);
    try {
      const token = localStorage.getItem('authToken');
      const headers = { Authorization: `Bearer ${token}` };

      const query = new URLSearchParams();

      if (filters.category_id) query.append('category_id', filters.category_id);
      if (filters.subcategory_id) query.append('subcategory_id', filters.subcategory_id);
      if (filters.location_id) query.append('location_id', filters.location_id);

      const res = await api.get(`/total-assets?${query.toString()}`, { headers });

      setAssets(res.data.data || []);
    } catch (err) {
      console.error(err);
      setError('Failed to fetch assets.');
    }
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" mt={5}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Container maxWidth="md" sx={{ mt: 4 }}>
      <Paper sx={{ p: 4 }}>
        <Typography variant="h6" mb={2} color="primary">
          Search Assets by Category / Subcategory / Location
        </Typography>

        {error && <Typography color="error">{error}</Typography>}

        <Box display="flex" gap={2} mb={3}>
          <FormControl fullWidth>
            <InputLabel>Category</InputLabel>
            <Select
              name="category_id"
              value={filters.category_id}
              label="Category"
              onChange={handleChange}
            >
              <MenuItem value="">All</MenuItem>
              {categories.map((cat) => (
                <MenuItem key={cat.id} value={cat.id}>
                  {cat.name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <FormControl fullWidth>
            <InputLabel>Subcategory</InputLabel>
            <Select
              name="subcategory_id"
              value={filters.subcategory_id}
              label="Subcategory"
              onChange={handleChange}
            >
              <MenuItem value="">All</MenuItem>
              {subcategories.map((sc) => (
                <MenuItem key={sc.id} value={sc.id}>
                  {sc.name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <FormControl fullWidth>
            <InputLabel>Location</InputLabel>
            <Select
              name="location_id"
              value={filters.location_id}
              label="Location"
              onChange={handleChange}
            >
              <MenuItem value="">All</MenuItem>
              {locations.map((loc) => (
                <MenuItem key={loc.id} value={loc.id}>
                  {loc.name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>

        <Button
          variant="contained"
          color="primary"
          onClick={handleSearch}
          sx={{ mb: 3 }}
        >
          Search
        </Button>

        {/* Asset Table */}
        {assets.length > 0 && (
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Asset Tag</TableCell>
                <TableCell>Category</TableCell>
                <TableCell>Subcategory</TableCell>
                <TableCell>Location</TableCell>
                <TableCell>Status</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {assets.map((asset) => (
                <TableRow key={asset.id}>
                  <TableCell>{asset.asset_tag}</TableCell>
                  <TableCell>{asset.category_name}</TableCell>
                  <TableCell>{asset.subcategory_name}</TableCell>
                  <TableCell>{asset.location_name}</TableCell>
                  <Button
                    variant="contained"
                    size="small"
                    sx={{
                      backgroundColor:
                        asset.status === 'Working'
                          ? '#4caf50'
                          : asset.status === 'Not Working'
                            ? '#ff9800'
                            : '#9e9e9e',
                      pointerEvents: 'none', // makes it unclickable
                    }}
                  >
                    {asset.status}
                  </Button>

                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}

        {assets.length === 0 && (
          <Typography mt={2}>No assets found. Try different filters.</Typography>
        )}
      </Paper>
    </Container>
  );
};

export default InventoryAssetList;


