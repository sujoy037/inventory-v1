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
    Autocomplete,
} from '@mui/material';
import api from '../../../api';
import { jwtDecode } from 'jwt-decode';

const AssetAssignmentForm = ({ assetId, onSuccess }) => {
    const [formData, setFormData] = useState({
        category_id: '',
        subcategory_id: '',
        vendor_id: '',
        location_id: '',
        asset_tag: '',
        name_of_user: '',
        building: '',
        floor: '',
        room_no: '',
        assignment_date: '',
        hrms_id_of_user: '',
        status_cd: '',
        usr_cd: '',
        posting_cd: '',
        office_cd: '',
        office_type: '',
    });

    const [loading, setLoading] = useState(false);
    const [loadingAsset, setLoadingAsset] = useState(false);
    const [loadingData, setLoadingData] = useState(true);
    const [error, setError] = useState('');
    const [errorMessage, setErrorMessage] = useState('');
    const [successMsg, setSuccessMsg] = useState('');

    const [categories, setCategories] = useState([]);
    const [subcategories, setSubcategories] = useState([]);
    const [vendors, setVendors] = useState([]);
    const [locations, setLocations] = useState([]);
    const [assetTags, setAssetTags] = useState([]);
    const [offices, setOffices] = useState([]);

    // User autocomplete states
    const [userOptions, setUserOptions] = useState([]);
    const [userLoading, setUserLoading] = useState(false);

    // Fetch dropdown data
    useEffect(() => {
        const fetchDropdownData = async () => {
            try {
                const token = localStorage.getItem('authToken');
                if (!token) throw new Error('Authentication token missing');

                const [categoryRes, subRes, vendorRes, locRes, officeRes] = await Promise.all([
                    api.get('/category', { headers: { Authorization: `Bearer ${token}` } }),
                    api.get('/subcategory', { headers: { Authorization: `Bearer ${token}` } }),
                    api.get('/vendors', { headers: { Authorization: `Bearer ${token}` } }),
                    api.get('/locations', { headers: { Authorization: `Bearer ${token}` } }),
                    api.get('/all-offices', { headers: { Authorization: `Bearer ${token}` } }),
                ]);

                setOffices(officeRes.data || []);
                setCategories(categoryRes.data || []);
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

        fetchDropdownData();
    }, []);

    // Fetch asset tags by location
    useEffect(() => {
        const fetchAssetTags = async () => {
            if (!formData.location_id) {
                setAssetTags([]);
                return;
            }

            try {
                const token = localStorage.getItem('authToken');
                const res = await api.get(`/assets/location/${formData.location_id}`, {
                    headers: { Authorization: `Bearer ${token}` },
                });
                setAssetTags(res.data || []);
            } catch (err) {
                console.error('Failed to fetch asset tags:', err);
                setAssetTags([]);
            }
        };

        fetchAssetTags();
    }, [formData.location_id]);

    // Decode token for usr_cd and posting_cd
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

    // Fetch data for edit mode
    useEffect(() => {
        if (!assetId) return;

        const fetchAsset = async () => {
            setLoadingAsset(true);
            setError('');
            try {
                const token = localStorage.getItem('authToken');
                const res = await api.get(`/asset-assignment/${assetId}`, {
                    headers: { Authorization: `Bearer ${token}` },
                });

                setFormData({
                    category_id: res.data.category_id || '',
                    subcategory_id: res.data.subcategory_id || '',
                    vendor_id: res.data.vendor_id || '',
                    location_id: res.data.location_id || '',
                    office_cd: res.data.office_cd || '',
                    office_type: res.data.office_type || '',
                    asset_tag: res.data.asset_tag || '',
                    name_of_user: res.data.name_of_user || '',
                    building: res.data.building || '',
                    floor: res.data.floor || '',
                    room_no: res.data.room_no || '',
                    assignment_date: res.data.assignment_date ? res.data.assignment_date.slice(0, 10) : '',
                    hrms_id_of_user: res.data.hrms_id_of_user || '',
                    status_cd: res.data.status_cd || '',
                    usr_cd: res.data.usr_cd || '',
                    posting_cd: res.data.posting_cd || '',
                });
            } catch (err) {
                setError('Failed to fetch asset assignment data');
            } finally {
                setLoadingAsset(false);
            }
        };

        fetchAsset();
    }, [assetId]);

    // Fetch users by name for autocomplete
    const fetchUsersByName = async (input) => {
        if (!input) {
            setUserOptions([]);
            return;
        }

        setUserLoading(true);
        try {
            const token = localStorage.getItem('authToken');
            const res = await api.get('/users-by-name', {
                params: { name: input },
                headers: { Authorization: `Bearer ${token}` },
            });
            setUserOptions(res.data || []);
        } catch (err) {
            console.error('Error fetching users:', err);
            setUserOptions([]);
        } finally {
            setUserLoading(false);
        }
    };

    

    // Handle input changes (except Office & Name of User)
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    // Custom handler for Office dropdown to set both office_cd and office_type
    const handleOfficeChange = (e) => {
        const officeValue = e.target.value;
        try {
            const officeObj = JSON.parse(officeValue);
            setFormData((prev) => ({
                ...prev,
                office_cd: officeObj.office_cd,
                office_type: officeObj.office_type,
            }));
        } catch {
            setFormData((prev) => ({
                ...prev,
                office_cd: '',
                office_type: '',
            }));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccessMsg('');
        setLoading(true);

        try {
            const token = localStorage.getItem('authToken');
            if (!token) throw new Error('Authentication token missing');

            if (assetId) {
                await api.put(`/asset-assignment/${assetId}`, formData, {
                    headers: { Authorization: `Bearer ${token}` },
                });
                setSuccessMsg('Asset assignment updated successfully!');
            } else {
                await api.post('/assign-assets', formData, {
                    headers: { Authorization: `Bearer ${token}` },
                });
                setSuccessMsg('Asset assigned successfully!');
                setFormData({
                    category_id: '',
                    subcategory_id: '',
                    vendor_id: '',
                    location_id: '',
                    office_cd: '',
                    office_type: '',
                    asset_tag: '',
                    name_of_user: '',
                    building: '',
                    floor: '',
                    room_no: '',
                    assignment_date: '',
                    hrms_id_of_user: '',
                    status_cd: '',
                    usr_cd: formData.usr_cd,
                    posting_cd: formData.posting_cd,
                });
            }

            if (onSuccess) onSuccess();
        } catch (err) {
            setError(
                err.response?.data?.message ||
                err.response?.data?.error ||
                'Operation failed'
            );
        } finally {
            setLoading(false);
        }
    };

    if (loadingAsset || loadingData) {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
                <CircularProgress />
            </Box>
        );
    }

    return (
        <Paper sx={{ p: 4, maxWidth: 700, margin: 'auto', mt: 4 }}>
            <Typography variant="h6" mb={2} color="primary" fontWeight="bold">
                {assetId ? 'Update Asset Assignment' : 'Assign Asset To The Custodian'}
            </Typography>

            {error && (
                <Typography variant="body2" color="error" mb={2}>
                    {error}
                </Typography>
            )}
            {errorMessage && (
                <Typography variant="body2" color="error" mb={2}>
                    {errorMessage}
                </Typography>
            )}
            {successMsg && (
                <Typography variant="body2" color="success.main" mb={2}>
                    {successMsg}
                </Typography>
            )}

            <form onSubmit={handleSubmit}>
                <Box display="flex" flexDirection="column" gap={2}>
                    {/* Category Dropdown */}
                    <FormControl fullWidth required>
                        <InputLabel>Category</InputLabel>
                        <Select
                            name="category_id"
                            value={formData.category_id}
                            label="Category"
                            onChange={handleChange}
                        >
                            {categories.map((cat) => (
                                <MenuItem key={cat.id} value={cat.id}>
                                    {cat.name}
                                </MenuItem>
                            ))}
                        </Select>
                    </FormControl>

                    {/* Subcategory Dropdown */}
                    <FormControl fullWidth required>
                        <InputLabel>Subcategory</InputLabel>
                        <Select
                            name="subcategory_id"
                            value={formData.subcategory_id}
                            label="Subcategory"
                            onChange={handleChange}
                        >
                            {subcategories.map((item) => (
                                <MenuItem key={item.id} value={item.id}>
                                    {item.name}
                                </MenuItem>
                            ))}
                        </Select>
                    </FormControl>

                    {/* Vendor Dropdown */}
                    <FormControl fullWidth required>
                        <InputLabel>Vendor</InputLabel>
                        <Select
                            name="vendor_id"
                            value={formData.vendor_id}
                            label="Vendor"
                            onChange={handleChange}
                        >
                            {vendors.map((vendor) => (
                                <MenuItem key={vendor.id} value={vendor.id}>
                                    {vendor.name}
                                </MenuItem>
                            ))}
                        </Select>
                    </FormControl>

                    {/* Location Dropdown */}
                    <FormControl fullWidth required>
                        <InputLabel>Location</InputLabel>
                        <Select
                            name="location_id"
                            value={formData.location_id}
                            label="Location"
                            onChange={handleChange}
                        >
                            {locations.map((loc) => (
                                <MenuItem key={loc.id} value={loc.id}>
                                    {loc.name}
                                </MenuItem>
                            ))}
                        </Select>
                    </FormControl>

                    {/* Office Dropdown */}
                    <FormControl fullWidth required>
                        <InputLabel>Office</InputLabel>
                        <Select
                            name="office_cd"
                            value={JSON.stringify({ office_cd: formData.office_cd, office_type: formData.office_type })}
                            label="Office"
                            onChange={handleOfficeChange}
                        >
                            {offices.length === 0 ? (
                                <MenuItem value="">No office found</MenuItem>
                            ) : (
                                offices.map((office) => (
                                    <MenuItem
                                        key={`${office.office_cd}-${office.office_type}`}
                                        value={JSON.stringify({ office_cd: office.office_cd, office_type: office.office_type })}
                                    >
                                        {office.office_nm} ({office.office_type})
                                    </MenuItem>
                                ))
                            )}
                        </Select>
                    </FormControl>

                    {/* Asset Tag Dropdown */}
                    <FormControl fullWidth required>
                        <InputLabel>Asset Tag</InputLabel>
                        <Select
                            name="asset_tag"
                            value={formData.asset_tag}
                            label="Asset Tag"
                            onChange={handleChange}
                        >
                            {assetTags.length === 0 ? (
                                <MenuItem value="">No assets available</MenuItem>
                            ) : (
                                assetTags.map((asset) => (
                                    <MenuItem key={asset.id} value={asset.asset_tag}>
                                        {asset.asset_tag}
                                    </MenuItem>
                                ))
                            )}
                        </Select>
                    </FormControl>

                    {/* User Name Autocomplete */}
                    <Autocomplete
                        freeSolo
                        options={userOptions}
                        getOptionLabel={(option) =>
                            typeof option === 'string' ? option : option.name_of_user || ''
                        }
                        onInputChange={(event, newInputValue) => {
                            setFormData((prev) => ({
                                ...prev,
                                name_of_user: newInputValue,
                            }));
                            fetchUsersByName(newInputValue);
                        }}
                        onChange={(event, selectedOption) => {
                            if (selectedOption) {
                                setFormData((prev) => ({
                                    ...prev,
                                    name_of_user: selectedOption.name_of_user,
                                    hrms_id_of_user: selectedOption.hrms_id_of_user || '',
                                    usr_cd: selectedOption.usr_cd || prev.usr_cd,
                                }));
                            }
                        }}
                        loading={userLoading}
                        renderInput={(params) => (
                            <TextField
                                {...params}
                                label="Name of User *"
                                required
                                fullWidth
                                InputProps={{
                                    ...params.InputProps,
                                    endAdornment: (
                                        <>
                                            {userLoading ? (
                                                <CircularProgress color="inherit" size={20} />
                                            ) : null}
                                            {params.InputProps.endAdornment}
                                        </>
                                    ),
                                }}
                            />
                        )}
                    />

                    {/* HRMS ID of User - readonly */}
                    <TextField
                        label="HRMS ID of User *"
                        name="hrms_id_of_user"
                        value={formData.hrms_id_of_user}
                        fullWidth
                        required
                        InputProps={{
                            readOnly: true,
                        }}
                    />

                    {/* Building */}
                    <TextField
                        label="Building *"
                        name="building"
                        value={formData.building}
                        onChange={handleChange}
                        fullWidth
                        required
                    />

                    {/* Floor */}
                    <FormControl fullWidth required>
                        <InputLabel>Floor</InputLabel>
                        <Select
                            name="floor"
                            value={formData.floor}
                            label="Floor"
                            onChange={handleChange}
                        >
                            <MenuItem value="gr">Ground Floor (gr)</MenuItem>
                            {[1, 2, 3, 4, 5, 6, 7, 8].map((floorNum) => (
                                <MenuItem key={floorNum} value={floorNum.toString()}>
                                    {floorNum}
                                </MenuItem>
                            ))}
                        </Select>
                    </FormControl>


                    {/* Room No */}
                    <TextField
                        label="Room No *"
                        name="room_no"
                        value={formData.room_no}
                        onChange={handleChange}
                        fullWidth
                        required
                    />

                    {/* Assignment Date */}
                    <TextField
                        label="Assignment Date *"
                        name="assignment_date"
                        type="date"
                        value={formData.assignment_date}
                        onChange={handleChange}
                        fullWidth
                        required
                        InputLabelProps={{ shrink: true }}
                    />

                    {/* Status Code */}
                    <FormControl fullWidth required>
                        <InputLabel>Status Code</InputLabel>
                        <Select
                            name="status_cd"
                            value={formData.status_cd}
                            label="Status Code"
                            onChange={handleChange}
                        >
                            <MenuItem value="Active">Active</MenuItem>
                            <MenuItem value="Inactive">Inactive</MenuItem>
                        </Select>
                    </FormControl>


                    {/* Hidden or readonly fields for usr_cd and posting_cd if needed */}
                    {/* You can remove below if you don't want to show them */}
                    {/* 
                    <TextField
                        label="User Code"
                        name="usr_cd"
                        value={formData.usr_cd}
                        fullWidth
                        InputProps={{ readOnly: true }}
                    />
                    <TextField
                        label="Posting Code"
                        name="posting_cd"
                        value={formData.posting_cd}
                        fullWidth
                        InputProps={{ readOnly: true }}
                    /> 
                    */}

                    <Box mt={2} textAlign="right">
                        <Button
                            variant="contained"
                            color="primary"
                            type="submit"
                            disabled={loading}
                        >
                            {loading ? 'Please wait...' : assetId ? 'Update' : 'Assign'}
                        </Button>
                    </Box>
                </Box>
            </form>
        </Paper>
    );
};

export default AssetAssignmentForm;
