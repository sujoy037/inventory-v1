import React, { useState, useEffect, useCallback } from 'react';
import {
  Container, Box, TextField, Button, MenuItem,
  Paper, Typography, CircularProgress, FormControl,
  InputLabel, Select, OutlinedInput, Chip
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import { Autocomplete } from '@mui/material';
import api from '../../../api';

const ITEM_HEIGHT = 48;
const ITEM_PADDING_TOP = 8;
const MenuProps = {
  PaperProps: {
    style: {
      maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
      width: 250,
    },
  },
};

const UserRoleCreate = () => {
  const [chargeCd, setChargeCd] = useState([]);
  const [usrCd, setUsrCd] = useState('');
  const [roleCd, setRoleCd] = useState('');
  const [statusCd, setStatusCd] = useState('');
  const [officeCd, setOfficeCd] = useState([]);
  const [circleCd, setCircleCd] = useState([]);
  const [startDt, setStartDt] = useState('');
  const [endDt, setEndDt] = useState('');

  const [roles, setRoles] = useState([]);
  const [statuses, setStatuses] = useState([]);
  const [users, setUsers] = useState([]);
  const [charges, setCharges] = useState([]);
  const [offices, setOffices] = useState([]);
  const [circles, setCircles] = useState([]);

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('authToken');
    if (!token) {
      setError('No token found, please log in again');
      setInitialLoading(false);
      return;
    }

    const fetchInitialData = async () => {
      try {
        const [rolesRes, statusesRes, chargesRes, usersRes, officesRes, circlesRes] = await Promise.all([
          api.get('/roles', { headers: { Authorization: `Bearer ${token}` } }),
          api.get('/statuses', { headers: { Authorization: `Bearer ${token}` } }),
          api.get('/charge-cd-list', { headers: { Authorization: `Bearer ${token}` } }),
          api.get('/users', { headers: { Authorization: `Bearer ${token}` } }),
          api.get('/office-cd', { headers: { Authorization: `Bearer ${token}` } }),
          api.get('/circles', { headers: { Authorization: `Bearer ${token}` } }),
        ]);

        setRoles(rolesRes.data);
        setStatuses(statusesRes.data);
        setCharges(chargesRes.data);
        setUsers(usersRes.data);
        setOffices(officesRes.data);
        setCircles(circlesRes.data);
      } catch (err) {
        console.error('Fetch error:', err);
        setError('Failed to load initial data');
      } finally {
        setInitialLoading(false);
      }
    };

    fetchInitialData();
  }, []);

  const renderSelectField = useCallback(
    (label, value, onChange, options, key, labelKey = '', required = false, disabled = false) => (
      <FormControl fullWidth sx={{ minWidth: 200 }} disabled={disabled} required={required}>
        <TextField
          select
          label={label}
          value={value}
          onChange={(e) => onChange(e.target.value)}
        >
          {options.map((opt) => (
            <MenuItem key={opt[key]} value={opt[key]}>
              {`${opt[key]}${labelKey && opt[labelKey] ? ' - ' + opt[labelKey] : ''}`}
            </MenuItem>
          ))}
        </TextField>
      </FormControl>
    ),
    []
  );

  const renderMultiSelectField = (label, selectedValues, setSelectedValues, options, key, labelKey) => (
    <FormControl fullWidth sx={{ minWidth: 200 }}>
      <InputLabel>{label}</InputLabel>
      <Select
        multiple
        value={selectedValues}
        onChange={(e) => setSelectedValues(e.target.value)}
        input={<OutlinedInput label={label} />}
        renderValue={(selected) => (
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
            {selected.map((value) => {
              const option = options.find((opt) => opt[key] === value);
              return <Chip key={value} label={option ? option[labelKey] : value} />;
            })}
          </Box>
        )}
        MenuProps={MenuProps}
      >
        {options.map((opt) => (
          <MenuItem key={opt[key]} value={opt[key]}>
            {`${opt[key]} - ${opt[labelKey]}`}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const data = {
      usr_cd: usrCd,
      role_cd: roleCd,
      status_cd: statusCd,
      charge_cd: chargeCd.length ? chargeCd : null,
      office_cd: officeCd.length ? officeCd : null,
      circle_cd: circleCd.length ? circleCd : null,
      start_dt: startDt,
      end_dt: endDt || null,
    };

    try {
      const token = localStorage.getItem('authToken');
      const response = await api.post('/assign-role-status', data, {
        headers: { Authorization: `Bearer ${token}` },
      });

      alert(`${response.data.message}. User assigned: ${response.data.assignedUser}`);

      // Reset form
      setUsrCd('');
      setRoleCd('');
      setStatusCd('');
      setChargeCd([]);
      setOfficeCd([]);
      setCircleCd([]);
      setStartDt('');
      setEndDt('');
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.error || 'Failed to assign role');
    } finally {
      setLoading(false);
    }
  };

  if (initialLoading) {
    return (
      <Container maxWidth="lg" sx={{ mt: 4, textAlign: 'center' }}>
        <CircularProgress />
        <Typography mt={2}>Loading...</Typography>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ mt: 4 }}>
      <Paper sx={{ p: 4 }}>
        <Typography variant="h6" mb={2}>
          Assign Role to User
        </Typography>

        {error && (
          <Box mb={2}>
            <Typography color="error">{error}</Typography>
          </Box>
        )}

        <Box component="form" onSubmit={handleSubmit} display="flex" flexDirection="column" gap={2}>
          {/* 🔍 Searchable User Dropdown */}
          <Autocomplete
            options={users}
            getOptionLabel={(option) => `${option.usr_cd} - ${option.usr_nm}`}
            value={users.find((u) => u.usr_cd === usrCd) || null}
            onChange={(e, newValue) => setUsrCd(newValue ? newValue.usr_cd : '')}
            renderInput={(params) => (
              <TextField {...params} label="User" required fullWidth />
            )}
            isOptionEqualToValue={(option, value) => option.usr_cd === value.usr_cd}
          />

          {renderSelectField('Role', roleCd, setRoleCd, roles, 'role_cd', 'role_nm', true)}
          {renderSelectField('Status', statusCd, setStatusCd, statuses, 'status_cd', 'status_nm', true)}
          {renderMultiSelectField('Charge', chargeCd, setChargeCd, charges, 'charge_cd', 'charge_nm')}
          {renderMultiSelectField('Office', officeCd, setOfficeCd, offices, 'office_cd', 'office_nm')}
          {renderMultiSelectField('Circle', circleCd, setCircleCd, circles, 'circle_cd', 'circle_nm')}

          <TextField
            fullWidth
            label="Start Date"
            type="date"
            value={startDt}
            onChange={(e) => setStartDt(e.target.value)}
            required
            InputLabelProps={{ shrink: true }}
          />
          <TextField
            fullWidth
            label="End Date (Optional)"
            type="date"
            value={endDt}
            onChange={(e) => setEndDt(e.target.value)}
            InputLabelProps={{ shrink: true }}
          />

          <Button
            type="submit"
            variant="contained"
            fullWidth
            disabled={loading}
            sx={{ py: 1.5, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1 }}
          >
            <AddIcon />
            {loading ? <CircularProgress size={24} /> : 'Assign Role'}
          </Button>
        </Box>
      </Paper>
    </Container>
  );
};

export default UserRoleCreate;
