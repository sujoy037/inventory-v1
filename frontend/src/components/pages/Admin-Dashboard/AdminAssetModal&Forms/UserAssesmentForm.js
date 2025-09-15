import React, { useState, useEffect } from 'react';
import {
  TextField,
  Button,
  Box,
  Typography,
  Paper,
  CircularProgress,
  Select,
  MenuItem,
  InputLabel,
  FormControl,
} from '@mui/material';
import api from '../../../../api';
import {jwtDecode} from 'jwt-decode';

const UserAssetAssignmentForm = ({ onSuccess }) => {
  const [formData, setFormData] = useState({
    category_id: '',
    subcategory_id: '',
    asset_tag: '',
    office_cd: '',
    office_nm: '',
    hrms_id: '',
    user_name: '',
    assigned_on: '',
    returned_on: '',
    status: '',
    usr_cd: '',
    posting_cd: '',
  });

  const [loading, setLoading] = useState(false);
  const [loadingData, setLoadingData] = useState(true);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const [categories, setCategories] = useState([]);
  const [subcategories, setSubcategories] = useState([]);
  const [offices, setOffices] = useState([]);
  const [assets, setAssets] = useState([]);

  // Decode JWT to get usr_cd and posting_cd on mount
  useEffect(() => {
    const token = localStorage.getItem('authToken');
    if (token) {
      try {
        const decoded = jwtDecode(token);
        setFormData((prev) => ({
          ...prev,
          usr_cd: decoded?.userId || '',
          posting_cd: decoded?.postingCode || '',
        }));
      } catch (err) {
        console.error('JWT decode error:', err);
      }
    }
  }, []);

  // Fetch categories, subcategories, and offices on mount
  useEffect(() => {
    const fetchDropdownData = async () => {
      try {
        const token = localStorage.getItem('authToken');
        if (!token) throw new Error('Authentication token missing');

        const [categoryRes, subRes, officeRes] = await Promise.all([
          api.get('/category', { headers: { Authorization: `Bearer ${token}` } }),
          api.get('/subcategory', { headers: { Authorization: `Bearer ${token}` } }),
          api.get('/all-offices', { headers: { Authorization: `Bearer ${token}` } }),
        ]);

        setCategories(categoryRes.data || []);
        setSubcategories(subRes.data || []);
        setOffices(officeRes.data || []);
      } catch (err) {
        console.error('Error fetching dropdown data:', err);
        setError('Failed to load dropdown data');
      } finally {
        setLoadingData(false);
      }
    };

    fetchDropdownData();
  }, []);

  // Filter subcategories by selected category
  const filteredSubcategories = subcategories.filter(
    (sub) => sub.category && String(sub.category.id) === String(formData.category_id)
  );

  // Set office_nm based on selected office_cd, reset asset_tag when office changes
  useEffect(() => {
    const office = offices.find((o) => o.office_cd === formData.office_cd);
    setFormData((prev) => ({
      ...prev,
      office_nm: office?.office_nm || '',
      asset_tag: '',
    }));
  }, [formData.office_cd, offices]);

  // Fetch assets filtered by category_id, subcategory_id, office_nm
  useEffect(() => {
    const fetchAssets = async () => {
      if (!formData.category_id || !formData.subcategory_id || !formData.office_nm) {
        setAssets([]);
        return;
      }

      try {
        const token = localStorage.getItem('authToken');
        const res = await api.get('/total-assigned-assets', {
          headers: { Authorization: `Bearer ${token}` },
          params: {
            category_id: formData.category_id,
            subcategory_id: formData.subcategory_id,
            office_nm: formData.office_nm,
          },
        });

        // Remove duplicate asset_tags
        const uniqueTags = new Set();
        const uniqueAssets = res.data.data.filter((a) => {
          if (!uniqueTags.has(a.asset_tag)) {
            uniqueTags.add(a.asset_tag);
            return true;
          }
          return false;
        });

        setAssets(uniqueAssets);
      } catch (err) {
        console.error('Failed to fetch assets', err);
        setError('Failed to load assets');
      }
    };

    fetchAssets();
  }, [formData.category_id, formData.subcategory_id, formData.office_nm]);

  // Handle changes in inputs
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleCategoryChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      category_id: e.target.value,
      subcategory_id: '',
      asset_tag: '',
    }));
  };

  const handleSubcategoryChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      subcategory_id: e.target.value,
      asset_tag: '',
    }));
  };

  const handleOfficeChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      office_cd: e.target.value,
      asset_tag: '',
    }));
  };

  const handleAssetTagChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      asset_tag: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');
    setLoading(true);

    // Basic validation
    if (
      !formData.category_id ||
      !formData.subcategory_id ||
      !formData.asset_tag ||
      !formData.office_cd ||
      !formData.hrms_id ||
      !formData.user_name ||
      !formData.status
    ) {
      setError('Please fill in all required fields.');
      setLoading(false);
      return;
    }

    try {
      const token = localStorage.getItem('authToken');
      if (!token) throw new Error('Authentication token missing');

      const payload = {
        category_id: formData.category_id,
        subcategory_id: formData.subcategory_id,
        asset_tag: formData.asset_tag,
        office_cd: formData.office_cd,
        hrms_id: formData.hrms_id,
        user_name: formData.user_name,
        assigned_on: formData.assigned_on || new Date().toISOString().split('T')[0],
        returned_on: formData.returned_on || null,
        status: formData.status,
        usr_cd: formData.usr_cd,
        posting_cd: formData.posting_cd,
      };

      await api.post('/user-assignments', payload, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setSuccessMsg('Asset assigned successfully!');

      // Reset form but keep usr_cd and posting_cd
      setFormData((prev) => ({
        category_id: '',
        subcategory_id: '',
        asset_tag: '',
        office_cd: '',
        office_nm: '',
        hrms_id: '',
        user_name: '',
        assigned_on: '',
        returned_on: '',
        status: '',
        usr_cd: prev.usr_cd,
        posting_cd: prev.posting_cd,
      }));

      if (onSuccess) onSuccess();
    } catch (err) {
      console.error('Assignment failed:', err);
      setError(err.response?.data?.error || 'Assignment failed');
    } finally {
      setLoading(false);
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
    <Paper sx={{ p: 4, maxWidth: 700, margin: 'auto', mt: 4 }}>
      <Typography variant="h6" mb={2} color="primary" fontWeight="bold">
        Assign Asset to User
      </Typography>

      {error && <Typography color="error" mb={2}>{error}</Typography>}
      {successMsg && <Typography color="success.main" mb={2}>{successMsg}</Typography>}

      <form onSubmit={handleSubmit}>
        <Box display="flex" flexDirection="column" gap={2}>
          {/* Category */}
          <FormControl fullWidth required>
            <InputLabel>Category</InputLabel>
            <Select
              name="category_id"
              value={formData.category_id}
              label="Category"
              onChange={handleCategoryChange}
            >
              {categories.map((cat) => (
                <MenuItem key={cat.id} value={cat.id}>{cat.name}</MenuItem>
              ))}
            </Select>
          </FormControl>

          {/* Subcategory */}
          <FormControl fullWidth required disabled={!formData.category_id}>
            <InputLabel>Subcategory</InputLabel>
            <Select
              name="subcategory_id"
              value={formData.subcategory_id}
              label="Subcategory"
              onChange={handleSubcategoryChange}
            >
              {filteredSubcategories.map((sub) => (
                <MenuItem key={sub.id} value={sub.id}>{sub.name}</MenuItem>
              ))}
            </Select>
          </FormControl>

          {/* Office */}
          <FormControl fullWidth required>
            <InputLabel>Office</InputLabel>
            <Select
              name="office_cd"
              value={formData.office_cd}
              label="Office"
              onChange={handleOfficeChange}
            >
              {offices.map((office) => (
                <MenuItem key={office.office_cd} value={office.office_cd}>
                  {office.office_nm}-{office.office_type}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          {/* Asset Tag */}
          <FormControl fullWidth required disabled={!formData.category_id || !formData.subcategory_id || !formData.office_nm}>
            <InputLabel>Asset Tag</InputLabel>
            <Select
              name="asset_tag"
              value={formData.asset_tag}
              label="Asset Tag"
              onChange={handleAssetTagChange}
            >
              {assets.map((asset) => (
                <MenuItem key={asset.asset_tag} value={asset.asset_tag}>
                  {asset.asset_tag}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          {/* HRMS ID */}
          <TextField
            label="HRMS ID"
            name="hrms_id"
            value={formData.hrms_id}
            onChange={handleChange}
            required
          />

          {/* User Name */}
          <TextField
            label="User Name"
            name="user_name"
            value={formData.user_name}
            onChange={handleChange}
            required
          />

          {/* Assigned On */}
          <TextField
            label="Assigned On"
            name="assigned_on"
            type="date"
            value={formData.assigned_on}
            onChange={handleChange}
            InputLabelProps={{ shrink: true }}
          />

          {/* Returned On */}
          <TextField
            label="Returned On"
            name="returned_on"
            type="date"
            value={formData.returned_on}
            onChange={handleChange}
            InputLabelProps={{ shrink: true }}
          />

          {/* Status */}
          <FormControl fullWidth required>
            <InputLabel>Status</InputLabel>
            <Select
              name="status"
              value={formData.status}
              label="Status"
              onChange={handleChange}
            >
              <MenuItem value="Assigned">Assigned</MenuItem>
              <MenuItem value="Returned">Returned</MenuItem>
              <MenuItem value="Repair">Repair</MenuItem>
              <MenuItem value="Lost">Lost</MenuItem>
              <MenuItem value="Damaged">Damaged</MenuItem>
            </Select>
          </FormControl>

          <Box mt={2} display="flex" justifyContent="flex-end">
            <Button type="submit" variant="contained" disabled={loading}>
              {loading ? 'Submitting...' : 'Submit'}
            </Button>
          </Box>
        </Box>
      </form>
    </Paper>
  );
};

export default UserAssetAssignmentForm;
