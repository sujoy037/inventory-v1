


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
  CircularProgress,
} from '@mui/material';
import { jwtDecode } from 'jwt-decode';
import api from '../../../api';

const InventoryRegisterForm = () => {
  const [formData, setFormData] = useState({
    category_id: '',
    subcategory_id: '',
    vendor_id: '',
    location_id: '',
    usr_cd: '',
    posting_cd: '',
    asset_tag: '',
    serial_number: '',
    model: '',
    purchase_date: '',
    order_no: '',
    order_date: '',
    warranty_start: '',
    warranty_expiry: '',
    status: '',
    notes: '',
  });

  const [categories, setCategories] = useState([]);
  const [subcategories, setSubcategories] = useState([]);
  const [vendors, setVendors] = useState([]);
  const [locations, setLocations] = useState([]);
  const [loadingData, setLoadingData] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  // Decode JWT and set usr_cd & posting_cd
  useEffect(() => {
    const token = localStorage.getItem('authToken');
    if (token) {
      try {
        const decoded = jwtDecode(token);
        if (decoded.userId && decoded.postingCode) {
          setFormData((prev) => ({
            ...prev,
            usr_cd: decoded.userId,
            posting_cd: decoded.postingCode,
          }));
        }
      } catch (err) {
        console.error('Failed to decode JWT token:', err);
      }
    }
  }, []);

  // Fetch dropdown data
  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem('authToken');
        if (!token) throw new Error('Authentication token missing');

        const [catRes, subRes, vendorRes, locRes] = await Promise.all([
          api.get('/category', { headers: { Authorization: `Bearer ${token}` } }),
          api.get('/subcategory', { headers: { Authorization: `Bearer ${token}` } }),
          api.get('/vendors', { headers: { Authorization: `Bearer ${token}` } }),
          api.get('/locations', { headers: { Authorization: `Bearer ${token}` } }),
        ]);

        setCategories(catRes.data || []);
        setSubcategories(subRes.data || []);
        setVendors(vendorRes.data || []);
        setLocations(locRes.data || []);
      } catch (err) {
        console.error('Error fetching dropdown data:', err);
        setErrorMessage('Failed to load dropdown data. Please refresh.');
      } finally {
        setLoadingData(false);
      }
    };

    fetchData();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');
    setSuccessMessage('');

    if (!formData.usr_cd || !formData.posting_cd || !formData.asset_tag) {
      setErrorMessage('Please fill in all required fields: User Code, Posting Code, Asset Tag.');
      return;
    }

    try {
      const token = localStorage.getItem('authToken');
      if (!token) {
        setErrorMessage('Authentication token missing. Please log in.');
        return;
      }

      const payload = {
        ...formData,
        category_id: formData.category_id || null,
        subcategory_id: formData.subcategory_id || null,
        vendor_id: formData.vendor_id || null,
        location_id: formData.location_id || null,
        serial_number: formData.serial_number || null,
        model: formData.model || null,
        purchase_date: formData.purchase_date || null,
        order_no: formData.order_no || null,
        order_date: formData.order_date || null,
        warranty_start: formData.warranty_start || null,
        warranty_expiry: formData.warranty_expiry || null,
        status: formData.status || null,
        notes: formData.notes || null,
      };

      await api.post('/create-assets', payload, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setSuccessMessage('Asset created successfully!');
      setFormData((prev) => ({
        category_id: '',
        subcategory_id: '',
        vendor_id: '',
        location_id: '',
        usr_cd: prev.usr_cd,
        posting_cd: prev.posting_cd,
        asset_tag: '',
        serial_number: '',
        model: '',
        purchase_date: '',
        order_no: '',
        order_date: '',
        warranty_start: '',
        warranty_expiry: '',
        status: '',
        notes: '',
      }));
    } catch (error) {
      const serverMsg = error.response?.data?.error;
      setErrorMessage(serverMsg || 'Failed to create asset.');
      console.error('Create asset error:', error);
    }
  };

  if (loadingData) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Container maxWidth="sm" sx={{ mt: 4 }}>
      <Paper sx={{ p: 4, borderRadius: 3, boxShadow: 3 }}>
        <Typography variant="h6" mb={3} color="primary" fontWeight="bold">
          Inventory Asset Allocation Form
        </Typography>

        {errorMessage && (
          <Typography variant="body2" color="error" mb={2}>
            {errorMessage}
          </Typography>
        )}
        {successMessage && (
          <Typography variant="body2" color="success.main" mb={2}>
            {successMessage}
          </Typography>
        )}

        <form onSubmit={handleSubmit}>
          <Box display="flex" flexDirection="column" gap={2}>

            {/* Category Dropdown */}
            <FormControl fullWidth>
              <InputLabel id="category-label">Category</InputLabel>
              <Select
                labelId="category-label"
                id="category_id"
                name="category_id"
                value={formData.category_id}
                label="Category"
                onChange={handleChange}
              >
                <MenuItem value="">None</MenuItem>
                {categories.map((cat) => (
                  <MenuItem key={cat.id} value={cat.id}>
                    {cat.name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            {/* Subcategory Dropdown */}
            <FormControl fullWidth>
              <InputLabel id="subcategory-label">Subcategory</InputLabel>
              <Select
                labelId="subcategory-label"
                id="subcategory_id"
                name="subcategory_id"
                value={formData.subcategory_id}
                label="Subcategory"
                onChange={handleChange}
              >
                <MenuItem value="">None</MenuItem>
                {subcategories.map((sc) => (
                  <MenuItem key={sc.id} value={sc.id}>
                    {sc.name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            {/* Vendor Dropdown */}
            <FormControl fullWidth>
              <InputLabel id="vendor-label">Vendor</InputLabel>
              <Select
                labelId="vendor-label"
                id="vendor_id"
                name="vendor_id"
                value={formData.vendor_id}
                label="Vendor"
                onChange={handleChange}
              >
                <MenuItem value="">None</MenuItem>
                {vendors.map((v) => (
                  <MenuItem key={v.id} value={v.id}>
                    {v.name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            {/* Location Dropdown */}
            <FormControl fullWidth>
              <InputLabel id="location-label">Location</InputLabel>
              <Select
                labelId="location-label"
                id="location_id"
                name="location_id"
                value={formData.location_id}
                label="Location"
                onChange={handleChange}
              >
                <MenuItem value="">None</MenuItem>
                {locations.map((loc) => (
                  <MenuItem key={loc.id} value={loc.id}>
                    {loc.name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <TextField label="User Code (usr_cd) *" name="usr_cd" value={formData.usr_cd} fullWidth required InputProps={{ readOnly: true }} />
            <TextField label="Posting Code (posting_cd) *" name="posting_cd" value={formData.posting_cd} fullWidth required InputProps={{ readOnly: true }} />
            <TextField label="Asset Tag *" name="asset_tag" value={formData.asset_tag} onChange={handleChange} required fullWidth />
            <TextField label="Serial Number" name="serial_number" value={formData.serial_number} onChange={handleChange} fullWidth />
            <TextField label="Model" name="model" value={formData.model} onChange={handleChange} fullWidth />

            <TextField label="Purchase Date" name="purchase_date" type="date" value={formData.purchase_date} onChange={handleChange} InputLabelProps={{ shrink: true }} fullWidth />
            <TextField label="Order Number" name="order_no" value={formData.order_no} onChange={handleChange} fullWidth />
            <TextField label="Order Date" name="order_date" type="date" value={formData.order_date} onChange={handleChange} InputLabelProps={{ shrink: true }} fullWidth />
            <TextField label="Warranty Start" name="warranty_start" type="date" value={formData.warranty_start} onChange={handleChange} InputLabelProps={{ shrink: true }} fullWidth />
            <TextField label="Warranty Expiry" name="warranty_expiry" type="date" value={formData.warranty_expiry} onChange={handleChange} InputLabelProps={{ shrink: true }} fullWidth />
            <FormControl fullWidth>
              <InputLabel id="status-label">Status</InputLabel>
              <Select
                labelId="status-label"
                id="status"
                name="status"
                value={formData.status}
                label="Status"
                onChange={handleChange}
              >
                <MenuItem value="">None</MenuItem>
                <MenuItem value="Working">Working</MenuItem>
                <MenuItem value="Not Working">Not Working</MenuItem>
              </Select>
            </FormControl>

            <TextField label="Notes" name="notes" multiline minRows={3} value={formData.notes} onChange={handleChange} fullWidth />

            <Button type="submit" variant="contained" sx={{
              background: 'linear-gradient(to right, #1976D2, #0D47A1)',
              color: 'white',
              fontSize: '14px',
              borderRadius: '8px',
              mt: 2,
              '&:hover': {
                background: 'linear-gradient(to right, #1565C0, #0D47A1)',
              },
            }}>
              Save Asset
            </Button>
          </Box>
        </form>
      </Paper>
    </Container>
  );
};

export default InventoryRegisterForm;
