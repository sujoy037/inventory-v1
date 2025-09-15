import React, { useState, useEffect } from 'react';
import {
  TextField,
  Button,
  Box,
  Typography,
  Paper,
  MenuItem,
  Select,
  InputLabel,
  FormControl,
  Grid,
  IconButton,
  Tooltip,
} from '@mui/material';
import RefreshIcon from '@mui/icons-material/Refresh';
import { useNavigate } from 'react-router-dom';
import api from '../../api';

import Header from "../Layout/Header";
import Footer from "../Layout/Footer";

const Login = () => {
  const navigate = useNavigate();
  const [usr_cd, setUsrCd] = useState('');
  const [passwd, setPasswd] = useState('');
  const [captcha, setCaptcha] = useState('');
  const [captchaImage, setCaptchaImage] = useState('');
  const [captchaId, setCaptchaId] = useState('');
  const [role, setRole] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    fetchCaptcha();
  }, []);

  const fetchCaptcha = async () => {
    try {
      const response = await api.get('/captcha');
      setCaptchaImage(response.data.captchaImage);
      setCaptchaId(response.data.captchaId);
    } catch (err) {
      console.error('Error fetching CAPTCHA:', err);
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      const response = await api.post('/user-login', {
        usr_cd,
        passwd,
        captcha,
        captchaId,
        role,
      });

      if (response.data.token) {
        localStorage.setItem('authToken', response.data.token);
        localStorage.setItem('selectedRole', role);
        localStorage.setItem('auth', 'true');

        if (role === 'Admin') {
          navigate('/admin-dashboard');
        } else if (role === 'ISD') {
          navigate('/dashboard');
        } else if (role === 'Employee') {
          navigate('/employee-dashboard');
        } else if (role === 'Technician') {
          navigate('/technician-dashboard');
        }
      }
    } catch (error) {
      setErrorMessage(error.response?.data?.message || 'Login failed');
      fetchCaptcha(); // refresh CAPTCHA on failure
    }
  };

  return (
    <>
      <Header />
      <Grid
        container
        justifyContent="center"
        alignItems="center"
        sx={{ minHeight: 'calc(100vh - 140px)', px: 2, py: 4 }}
      >
        <Grid item xs={12} sm={8} md={5} lg={4}>
          <Paper
            elevation={3}
            sx={{
              padding: { xs: 3, md: 4 },
              borderRadius: 3,
              boxShadow: '0px 4px 15px rgba(0,0,0,0.1)',
              textAlign: 'center',
            }}
          >
            <Typography variant="h5" fontWeight="bold" color="#1976D2" mb={3}>
              Login
            </Typography>
            {errorMessage && (
              <Typography variant="body2" color="error" align="center" mb={2}>
                {errorMessage}
              </Typography>
            )}
            <form onSubmit={handleSubmit}>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <TextField
                  label="User ID"
                  variant="outlined"
                  value={usr_cd}
                  onChange={(e) => setUsrCd(e.target.value)}
                  fullWidth
                  size="small"
                  required
                />
                <TextField
                  label="Password"
                  variant="outlined"
                  type="password"
                  value={passwd}
                  onChange={(e) => setPasswd(e.target.value)}
                  fullWidth
                  size="small"
                  required
                />
                <FormControl fullWidth size="small" required>
                  <InputLabel>Role</InputLabel>
                  <Select value={role} onChange={(e) => setRole(e.target.value)} label="Role">
                    <MenuItem value="ISD">ISD</MenuItem>
                    <MenuItem value="Admin">Admin</MenuItem>
                    <MenuItem value="Employee">Employee</MenuItem>
                    <MenuItem value="Technician">Technician</MenuItem>
                  </Select>
                </FormControl>

                {/* CAPTCHA Section */}
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <Box sx={{ position: 'relative', display: 'inline-block' }}>
                    <img
                      src={captchaImage}
                      alt="CAPTCHA"
                      style={{
                        height: 60,
                        width: 150,
                        borderRadius: 4,
                        border: '1px solid #ccc',
                        backgroundColor: '#fff',
                      }}
                    />
                    <Tooltip title="Reload CAPTCHA">
                      <IconButton
                        onClick={fetchCaptcha}
                        size="small"
                        sx={{
                          position: 'absolute',
                          top: -8,
                          right: -8,
                          backgroundColor: '#fff',
                          boxShadow: 1,
                          '&:hover': {
                            backgroundColor: '#f0f0f0',
                          },
                        }}
                      >
                        <RefreshIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                  </Box>

                  <TextField
                    label="Enter CAPTCHA"
                    variant="outlined"
                    value={captcha}
                    onChange={(e) => setCaptcha(e.target.value)}
                    fullWidth
                    size="small"
                    required
                  />
                </Box>

                <Button
                  variant="contained"
                  type="submit"
                  fullWidth
                  sx={{
                    background: 'linear-gradient(to right, #1976D2, #0D47A1)',
                    color: 'white',
                    padding: '10px',
                    fontSize: '16px',
                    borderRadius: '8px',
                    '&:hover': {
                      background: 'linear-gradient(to right, #1565C0, #0D47A1)',
                    },
                  }}
                >
                  Log In
                </Button>
              </Box>
            </form>
          </Paper>

          {/* Decorative SVG Wave */}
          <Box
            component="svg"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 1440 320"
            preserveAspectRatio="none"
            sx={{
              width: '100%',
              height: { xs: 80, md: 120 },
              mt: 4,
            }}
          >
            <path
              fill="#1976D2"
              fillOpacity="1"
              d="M0,224L48,213.3C96,203,192,181,288,160C384,139,480,117,576,117.3C672,117,768,139,864,149.3C960,160,1056,160,1152,154.7C1248,149,1344,139,1392,133.3L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
            />
          </Box>
        </Grid>
      </Grid>
      <Footer />
    </>
  );
};

export default Login;
