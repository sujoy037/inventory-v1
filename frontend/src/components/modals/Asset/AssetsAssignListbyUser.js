import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Paper,
  Typography,
  Select,
  MenuItem,
  InputLabel,
  FormControl,
  Button,
  CircularProgress,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  TablePagination,
  TextField,
} from '@mui/material';
import api from '../../../api';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import Papa from 'papaparse';

const AssetsAssignListbyUser = () => {
  const [filters, setFilters] = useState({
    category_id: '',
    subcategory_id: '',
    location_id: '',
    office_nm: '',
  });

  const [categories, setCategories] = useState([]);
  const [subcategories, setSubcategories] = useState([]);
  const [locations, setLocations] = useState([]);
  const [offices, setOffices] = useState([]);
  const [loading, setLoading] = useState(false);
  const [assets, setAssets] = useState([]);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  useEffect(() => {
    const fetchDropdowns = async () => {
      try {
        const token = localStorage.getItem('authToken');
        const [catRes, subcatRes, locRes, officeRes] = await Promise.all([
          api.get('/category', { headers: { Authorization: `Bearer ${token}` } }),
          api.get('/subcategory', { headers: { Authorization: `Bearer ${token}` } }),
          api.get('/locations', { headers: { Authorization: `Bearer ${token}` } }),
          api.get('/all-offices', { headers: { Authorization: `Bearer ${token}` } }),
        ]);
        setCategories(catRes.data || []);
        setSubcategories(subcatRes.data || []);
        setLocations(locRes.data || []);
        setOffices(officeRes.data || []);
      } catch (err) {
        setError('Failed to load dropdowns');
      }
    };

    fetchDropdowns();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  // Reset pagination page to 0 when search term changes
  useEffect(() => {
    setPage(0);
  }, [searchTerm]);

  const handleSearch = async () => {
    setLoading(true);
    setError('');
    setAssets([]);
    try {
      const token = localStorage.getItem('authToken');
      const params = new URLSearchParams();

      if (filters.category_id) params.append('category_id', filters.category_id);
      if (filters.subcategory_id) params.append('subcategory_id', filters.subcategory_id);
      if (filters.location_id) params.append('location_id', filters.location_id);
      if (filters.office_nm) params.append('office_nm', filters.office_nm);

      // Optional: Send searchTerm as user param for backend filtering
      if (searchTerm.trim()) params.append('user', searchTerm.trim());

      const response = await api.get(`/total-assigned-assets?${params.toString()}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      // ✅ Add this line to inspect response
      console.log('Fetched assets:', response.data?.data)

      setAssets(response.data?.data || []);
    } catch (err) {
      console.error('Search error:', err);
      setError('Failed to fetch assigned assets.');
    } finally {
      setLoading(false);
    }
  };

  const handleChangePage = (_, newPage) => setPage(newPage);
  const handleChangeRowsPerPage = (e) => {
    setRowsPerPage(parseInt(e.target.value, 10));
    setPage(0);
  };

  const handleExportCSV = () => {
    const csvData = assets.map(
      ({
        assignment_id,
        asset_tag,
        name_of_user,
        hrms_id_of_user,
        category_name,
        subcategory_name,
        location_name,
        office_name,
        assignment_date,
        status_cd,
      }) => ({
        assignment_id,
        asset_tag,
        name_of_user,
        hrms_id_of_user,
        category_name,
        subcategory_name,
        location_name,
        office_name,
        assignment_date,
        status_cd,
      })
    );

    const csv = Papa.unparse(csvData);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);

    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'assigned_assets.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleExportPDF = () => {
    const doc = new jsPDF();
    doc.text('Assigned Assets', 14, 10);

    const tableData = assets.map((row) => [
      row.asset_tag,
      row.name_of_user,
      row.hrms_id_of_user,
      row.category_name,
      row.subcategory_name,
      row.location_name,
      row.office_name,
      row.assignment_date,
      row.status_cd,
    ]);

    autoTable(doc, {
      head: [['Asset Tag', 'User', 'HRMS ID', 'Category', 'Subcategory', 'Location', 'Office', 'Date', 'Status']],
      body: tableData,
    });

    doc.save('assigned_assets.pdf');
  };
  const handleReturn = async (assignmentId) => {
    if (!window.confirm('Are you sure you want to return this asset?')) return;

    try {
      const token = localStorage.getItem('authToken');
      await api.put(`/asset-assignment/return/${assignmentId}`, {}, {
        headers: { Authorization: `Bearer ${token}` },
      });

      // Refresh data
      await handleSearch();
    } catch (err) {
      console.error('Failed to return asset:', err);
      alert('Failed to return asset. Please try again.');
    }
  };

  // Filter assets client-side by searchTerm as well (double safety)
  const filteredAssets = assets.filter((asset) =>
    asset.name_of_user?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Container maxWidth="lg" sx={{ mt: 4 }}>
      <Paper sx={{ p: 4 }}>
        <Typography variant="h6" mb={2}>
          Search Assigned Assets
        </Typography>

        <Box display="flex" gap={2} flexWrap="wrap" mb={2}>
          <FormControl fullWidth sx={{ minWidth: 200 }}>
            <InputLabel shrink>Category</InputLabel>
            <Select
              name="category_id"
              value={filters.category_id}
              onChange={handleChange}
              displayEmpty
              renderValue={(selected) => {
                if (selected === '') return 'All';
                const selectedCategory = categories.find((cat) => cat.id === selected);
                return selectedCategory ? selectedCategory.name : '';
              }}
            >
              <MenuItem value="">All</MenuItem>
              {categories.map((cat) => (
                <MenuItem key={cat.id} value={cat.id}>
                  {cat.name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <FormControl fullWidth sx={{ minWidth: 200 }}>
            <InputLabel shrink>Subcategory</InputLabel>
            <Select
              name="subcategory_id"
              value={filters.subcategory_id}
              onChange={handleChange}
              displayEmpty
              renderValue={(selected) => {
                if (selected === '') return 'All';
                const selectedSub = subcategories.find((sub) => sub.id === selected);
                return selectedSub ? selectedSub.name : '';
              }}
            >
              <MenuItem value="">All</MenuItem>
              {subcategories.map((sub) => (
                <MenuItem key={sub.id} value={sub.id}>
                  {sub.name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <FormControl fullWidth sx={{ minWidth: 200 }}>
            <InputLabel shrink>Location</InputLabel>
            <Select
              name="location_id"
              value={filters.location_id}
              onChange={handleChange}
              displayEmpty
              renderValue={(selected) => {
                if (selected === '') return 'All';
                const selectedLoc = locations.find((loc) => loc.id === selected);
                return selectedLoc ? selectedLoc.name : '';
              }}
            >
              <MenuItem value="">All</MenuItem>
              {locations.map((loc) => (
                <MenuItem key={loc.id} value={loc.id}>
                  {loc.name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <FormControl fullWidth sx={{ minWidth: 200 }}>
            <InputLabel shrink>Office</InputLabel>
            <Select
              name="office_nm"
              value={filters.office_nm}
              onChange={handleChange}
              displayEmpty
              renderValue={(selected) => {
                if (selected === '') return 'All';
                const selectedOffice = offices.find((office) => office.office_nm === selected);
                return selectedOffice ? selectedOffice.office_nm : '';
              }}
            >
              <MenuItem value="">All</MenuItem>
              {offices.map((office) => (
                <MenuItem key={office.office_cd} value={office.office_nm}>
                  {office.office_nm}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <Button variant="contained" onClick={handleSearch} sx={{ alignSelf: 'center' }}>
            Search
          </Button>
        </Box>

        <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
          <Typography variant="h6">Assigned Assets</Typography>
          <TextField
            label="Search by User"
            variant="outlined"
            size="small"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            sx={{ minWidth: 300 }}
          />
        </Box>

        {loading ? (
          <Box display="flex" justifyContent="center" mt={3}>
            <CircularProgress />
          </Box>
        ) : error ? (
          <Typography color="error">{error}</Typography>
        ) : filteredAssets.length > 0 ? (
          <>
            <Box display="flex" justifyContent="flex-end" gap={2} mb={2}>
              <Button variant="outlined" color="primary" onClick={handleExportCSV}>
                Export CSV
              </Button>
              <Button variant="outlined" color="secondary" onClick={handleExportPDF}>
                Export PDF
              </Button>
            </Box>

            <Table>
              <TableHead>
                <TableRow sx={{ backgroundColor: 'primary.main' }}>
                  <TableCell sx={{ color: 'white' }}>Asset Tag</TableCell>
                  <TableCell sx={{ color: 'white' }}>User</TableCell>
                  <TableCell sx={{ color: 'white' }}>HRMS ID</TableCell>
                  <TableCell sx={{ color: 'white' }}>Category</TableCell>
                  <TableCell sx={{ color: 'white' }}>Subcategory</TableCell>
                  <TableCell sx={{ color: 'white' }}>Location</TableCell>
                  <TableCell sx={{ color: 'white' }}>Office/Charge/Circle</TableCell>
                  <TableCell sx={{ color: 'white' }}>Date</TableCell>
                  <TableCell sx={{ color: 'white' }}>Status</TableCell>
                  <TableCell sx={{ color: 'white' }}>Action</TableCell>
                </TableRow>
              </TableHead>


              <TableBody>
                {filteredAssets
                  .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                  .map((asset) => (
                    <TableRow key={asset.assignment_id}>
                      <TableCell>{asset.asset_tag}</TableCell>
                      <TableCell>{asset.name_of_user}</TableCell>
                      <TableCell>{asset.hrms_id_of_user}</TableCell>
                      <TableCell>{asset.category_name}</TableCell>
                      <TableCell>{asset.subcategory_name}</TableCell>
                      <TableCell>{asset.location_name}</TableCell>
                      <TableCell>{asset.office_name || asset.office_nm || asset.office_cd}</TableCell>
                      <TableCell>{asset.assignment_date}</TableCell>

                      <Button
                        variant="contained"
                        size="small"
                        sx={{
                          backgroundColor:
                            asset.status_cd === 'Active'
                              ? '#4caf50'
                              : asset.status === 'InActive'
                                ? '#ff9800'
                                : '#9e9e9e',
                          pointerEvents: 'none', // makes it unclickable
                        }}
                      >
                        {asset.status_cd}
                      </Button>

                      {/* 🔽 New Action Button Cell */}
                      <TableCell>
                        <Button
                          variant="contained"
                          color="warning"
                          size="small"
                          onClick={() => handleReturn(asset.assignment_id)}
                          disabled={asset.status_cd === 'Returned'} // Optional: disable if already returned
                        >
                          Return
                        </Button>
                      </TableCell>
                    </TableRow>

                  ))}
              </TableBody>
            </Table>

            <TablePagination
              rowsPerPageOptions={[5, 10, 25]}
              component="div"
              count={filteredAssets.length}
              rowsPerPage={rowsPerPage}
              page={page}
              onPageChange={handleChangePage}
              onRowsPerPageChange={handleChangeRowsPerPage}
            />
          </>
        ) : (
          <Typography>No assigned assets found.</Typography>
        )}
      </Paper>
    </Container>
  );
};

export default AssetsAssignListbyUser;
