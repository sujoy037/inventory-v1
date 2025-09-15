// import React, { useState, useEffect } from 'react';
// import {
//   TextField,
//   Button,
//   Box,
//   Typography,
//   Container,
//   Paper,
//   MenuItem,
//   FormControl,
//   InputLabel,
//   Select,
//   CircularProgress,
// } from '@mui/material';
// import {jwtDecode} from 'jwt-decode'; // fix import, it's default export
// import api from '../../../api'; // Adjust path based on your project structure

// const ComplaintRegisterForm = () => {
//   const [formData, setFormData] = useState({
//     usr_cd: '',
//     posting_cd: '',
//     asset_tag: '',
//     subcategory_id: '', // added this line
//     complaint_type: '',
//     description: '',
//     priority: '',
//     status: 'Pending', // Default status
//   });

//   const [assets, setAssets] = useState([]);
//   const [subcategories, setSubcategories] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [successMessage, setSuccessMessage] = useState('');
//   const [errorMessage, setErrorMessage] = useState('');
//   const [error, setError] = useState('');

//   // Fetch subcategories dropdown data
//   const fetchDropdowns = async () => {
//     try {
//       const token = localStorage.getItem('authToken');
//       const subcatRes = await api.get('/subcategory', {
//         headers: { Authorization: `Bearer ${token}` },
//       });

//       setSubcategories(subcatRes.data || []);
//     } catch (err) {
//       setError('Failed to load dropdowns');
//       console.error('Dropdown fetch error:', err);
//     }
//   };

//   // Fetch assets data
//   const fetchAssets = async () => {
//     try {
//       const token = localStorage.getItem('authToken');
//       if (!token) throw new Error('No token found');

//       const res = await api.get('/assets', {
//         headers: { Authorization: `Bearer ${token}` },
//       });

//       setAssets(res.data || []);
//     } catch (err) {
//       console.error('Failed to fetch assets:', err);
//       setErrorMessage('Failed to load assets. Try again.');
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Decode JWT to get user info once on mount
//   useEffect(() => {
//     const token = localStorage.getItem('authToken');
//     if (token) {
//       try {
//         const decoded = jwtDecode(token);
//         setFormData((prev) => ({
//           ...prev,
//           usr_cd: decoded.userId || '',
//           posting_cd: decoded.postingCode || '',
//         }));
//       } catch (err) {
//         console.error('JWT decode error:', err);
//       }
//     }
//   }, []);

//   // Fetch subcategories and assets on mount
//   useEffect(() => {
//     fetchDropdowns();
//     fetchAssets();
//   }, []);

//   const handleChange = (e) => {
//     const { name, value } = e.target;

//     setFormData((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setErrorMessage('');
//     setSuccessMessage('');

//     if (!formData.asset_tag || !formData.complaint_type || !formData.description) {
//       setErrorMessage('Please fill in all required fields.');
//       return;
//     }

//     try {
//       const token = localStorage.getItem('authToken');
//       if (!token) throw new Error('No auth token');

//       await api.post('/complaints', formData, {
//         headers: { Authorization: `Bearer ${token}` },
//       });

//       setSuccessMessage('Complaint registered successfully.');
//       setFormData((prev) => ({
//         ...prev,
//         asset_tag: '',
//         subcategory_id: '',  // reset subcategory on success
//         complaint_type: '',
//         description: '',
//         priority: '',
//         status: 'Pending',
//       }));
//     } catch (err) {
//       const serverMsg = err.response?.data?.error;
//       setErrorMessage(serverMsg || 'Failed to register complaint.');
//       console.error(err);
//     }
//   };

//   if (loading) {
//     return (
//       <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
//         <CircularProgress />
//       </Box>
//     );
//   }

//   return (
//     <Container maxWidth="sm" sx={{ mt: 4 }}>
//       <Paper sx={{ p: 4, borderRadius: 3, boxShadow: 3 }}>
//         <Typography variant="h6" mb={3} color="primary" fontWeight="bold">
//           Complaint Register Form
//         </Typography>

//         {errorMessage && (
//           <Typography color="error" mb={2}>
//             {errorMessage}
//           </Typography>
//         )}
//         {successMessage && (
//           <Typography color="success.main" mb={2}>
//             {successMessage}
//           </Typography>
//         )}

//         <form onSubmit={handleSubmit}>
//           <Box display="flex" flexDirection="column" gap={2}>
//             <TextField
//               label="User Code (usr_cd)"
//               name="usr_cd"
//               value={formData.usr_cd}
//               fullWidth
//               InputProps={{ readOnly: true }}
//             />

//             <TextField
//               label="Posting Code (posting_cd)"
//               name="posting_cd"
//               value={formData.posting_cd}
//               fullWidth
//               InputProps={{ readOnly: true }}
//             />

//             {/* Subcategory Dropdown */}
//             <FormControl fullWidth sx={{ minWidth: 200 }}>
//               <InputLabel id="subcategory-label">Subcategory</InputLabel>
//               <Select
//                 labelId="subcategory-label"
//                 name="subcategory_id"
//                 value={formData.subcategory_id}
//                 label="Subcategory"
//                 onChange={handleChange}
//               >
//                 <MenuItem value="">None</MenuItem>
//                 {subcategories.map((sub) => (
//                   <MenuItem key={sub.id} value={sub.id}>
//                     {sub.name}
//                   </MenuItem>
//                 ))}
//               </Select>
//             </FormControl>

//             {/* Asset Dropdown */}
//             <FormControl fullWidth>
//               <InputLabel id="asset_tag-label">Asset Tag</InputLabel>
//               <Select
//                 labelId="asset_tag-label"
//                 id="asset_tag"
//                 name="asset_tag"
//                 value={formData.asset_tag}
//                 label="Asset Tag"
//                 onChange={handleChange}
//                 required
//               >
//                 <MenuItem value="">None</MenuItem>
//                 {assets.map((asset) => (
//                   <MenuItem key={asset.id} value={asset.asset_tag}>
//                     {asset.asset_tag}
//                   </MenuItem>
//                 ))}
//               </Select>
//             </FormControl>

//             <TextField
//               label="Description"
//               name="description"
//               value={formData.description}
//               onChange={handleChange}
//               multiline
//               minRows={3}
//               required
//               fullWidth
//             />

//             <FormControl fullWidth>
//               <InputLabel id="priority-label">Priority</InputLabel>
//               <Select
//                 labelId="priority-label"
//                 id="priority"
//                 name="priority"
//                 value={formData.priority}
//                 label="Priority"
//                 onChange={handleChange}
//               >
//                 <MenuItem value="">None</MenuItem>
//                 <MenuItem value="Low">Low</MenuItem>
//                 <MenuItem value="Medium">Medium</MenuItem>
//                 <MenuItem value="High">High</MenuItem>
//               </Select>
//             </FormControl>

//             <Button
//               type="submit"
//               variant="contained"
//               sx={{
//                 background: 'linear-gradient(to right, #1976D2, #0D47A1)',
//                 color: 'white',
//                 fontSize: '14px',
//                 borderRadius: '8px',
//                 mt: 2,
//                 '&:hover': {
//                   background: 'linear-gradient(to right, #1565C0, #0D47A1)',
//                 },
//               }}
//             >
//               Submit Complaint
//             </Button>
//           </Box>
//         </form>
//       </Paper>
//     </Container>
//   );
// };

// export default ComplaintRegisterForm;
import React, { useState, useEffect } from 'react';
import {
  TextField,
  Button,
  Box,
  Typography,
  Container,
  Paper,
  MenuItem,
  FormControl,
  InputLabel,
  Select,
  CircularProgress,
  IconButton,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import {jwtDecode} from 'jwt-decode';
import api from '../../../api';

const ComplaintRegisterForm = () => {
  const [formData, setFormData] = useState({
    usr_cd: '',
    posting_cd: '',
    pairs: [{ subcategory_id: '', asset_tag: '' }], // array of pairs
    complaint_type: '',
    description: '',
    priority: '',
    status: 'Pending',
  });

  const [subcategories, setSubcategories] = useState([]);
  const [assets, setAssets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const fetchDropdowns = async () => {
    try {
      const token = localStorage.getItem('authToken');
      const [subcatRes, assetsRes] = await Promise.all([
        api.get('/subcategory', { headers: { Authorization: `Bearer ${token}` } }),
        api.get('/assets', { headers: { Authorization: `Bearer ${token}` } }),
      ]);

      setSubcategories(subcatRes.data || []);
      setAssets(assetsRes.data || []);
    } catch (err) {
      setErrorMessage('Failed to load dropdown data.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const token = localStorage.getItem('authToken');
    if (token) {
      try {
        const decoded = jwtDecode(token);
        setFormData((prev) => ({
          ...prev,
          usr_cd: decoded.userId || '',
          posting_cd: decoded.postingCode || '',
        }));
      } catch (err) {
        console.error('JWT decode error:', err);
      }
    }
  }, []);

  useEffect(() => {
    fetchDropdowns();
  }, []);

  // Handle change for pairs
  const handlePairChange = (index, field, value) => {
    setFormData((prev) => {
      const newPairs = [...prev.pairs];
      newPairs[index] = {
        ...newPairs[index],
        [field]: value,
      };
      return { ...prev, pairs: newPairs };
    });
  };

  const addPair = () => {
    setFormData((prev) => ({
      ...prev,
      pairs: [...prev.pairs, { subcategory_id: '', asset_tag: '' }],
    }));
  };

  const removePair = (index) => {
    setFormData((prev) => {
      const newPairs = [...prev.pairs];
      newPairs.splice(index, 1);
      // Ensure at least one pair remains
      return {
        ...prev,
        pairs: newPairs.length ? newPairs : [{ subcategory_id: '', asset_tag: '' }],
      };
    });
  };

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

    // Validate all pairs: no empty subcategory or asset_tag
    for (const pair of formData.pairs) {
      if (!pair.subcategory_id || !pair.asset_tag) {
        setErrorMessage('Please fill in all subcategory and asset tag pairs.');
        return;
      }
    }

    if (!formData.description) {
      setErrorMessage('Please enter a description.');
      return;
    }

    try {
      const token = localStorage.getItem('authToken');
      if (!token) throw new Error('No auth token');

      await api.post('/complaints', formData, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setSuccessMessage('Complaint registered successfully.');
      setFormData((prev) => ({
        ...prev,
        pairs: [{ subcategory_id: '', asset_tag: '' }],
        complaint_type: '',
        description: '',
        priority: '',
        status: 'Pending',
      }));
    } catch (err) {
      const serverMsg = err.response?.data?.error;
      setErrorMessage(serverMsg || 'Failed to register complaint.');
      console.error(err);
    }
  };

  if (loading) {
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
          Complaint Register Form
        </Typography>

        {errorMessage && (
          <Typography color="error" mb={2}>
            {errorMessage}
          </Typography>
        )}
        {successMessage && (
          <Typography color="success.main" mb={2}>
            {successMessage}
          </Typography>
        )}

        <form onSubmit={handleSubmit}>
          <Box display="flex" flexDirection="column" gap={2}>
            <TextField
              label="User Code (usr_cd)"
              name="usr_cd"
              value={formData.usr_cd}
              fullWidth
              InputProps={{ readOnly: true }}
            />

            <TextField
              label="Posting Code (posting_cd)"
              name="posting_cd"
              value={formData.posting_cd}
              fullWidth
              InputProps={{ readOnly: true }}
            />

            {/* Dynamic pairs: subcategory + asset_tag */}
            {formData.pairs.map((pair, index) => (
              <Box
                key={index}
                sx={{ display: 'flex', alignItems: 'center', gap: 1 }}
              >
                <FormControl fullWidth>
                  <InputLabel id={`item-label-${index}`}>Item</InputLabel>
                  <Select
                    labelId={`subcategory-label-${index}`}
                    value={pair.subcategory_id}
                    label="Subcategory"
                    onChange={(e) =>
                      handlePairChange(index, 'subcategory_id', e.target.value)
                    }
                    required
                  >
                    <MenuItem value="">None</MenuItem>
                    {subcategories.map((sub) => (
                      <MenuItem key={sub.id} value={sub.id}>
                        {sub.name}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>

                <FormControl fullWidth>
                  <InputLabel id={`asset-tag-label-${index}`}>Asset Tag</InputLabel>
                  <Select
                    labelId={`asset-tag-label-${index}`}
                    value={pair.asset_tag}
                    label="Asset Tag"
                    onChange={(e) => handlePairChange(index, 'asset_tag', e.target.value)}
                    required
                  >
                    <MenuItem value="">None</MenuItem>
                    {assets.map((asset) => (
                      <MenuItem key={asset.id} value={asset.asset_tag}>
                        {asset.asset_tag}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>

                {/* Remove button if more than one pair */}
                {formData.pairs.length > 1 && (
                  <IconButton
                    color="error"
                    aria-label="remove pair"
                    onClick={() => removePair(index)}
                    sx={{ mt: '10px' }}
                  >
                    <DeleteIcon />
                  </IconButton>
                )}
              </Box>
            ))}

            {/* Add pair button */}
            <Button
              variant="outlined"
              startIcon={<AddIcon />}
              onClick={addPair}
              sx={{ alignSelf: 'flex-start' }}
            >
              Add Pair
            </Button>

            <TextField
              label="Description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              multiline
              minRows={3}
              required
              fullWidth
            />

            <FormControl fullWidth>
              <InputLabel id="priority-label">Priority</InputLabel>
              <Select
                labelId="priority-label"
                name="priority"
                value={formData.priority}
                label="Priority"
                onChange={handleChange}
              >
                <MenuItem value="">None</MenuItem>
                <MenuItem value="Low">Low</MenuItem>
                <MenuItem value="Medium">Medium</MenuItem>
                <MenuItem value="High">High</MenuItem>
              </Select>
            </FormControl>

            <Button
              type="submit"
              variant="contained"
              sx={{
                background: 'linear-gradient(to right, #1976D2, #0D47A1)',
                color: 'white',
                fontSize: '14px',
                borderRadius: '8px',
                mt: 2,
                '&:hover': {
                  background: 'linear-gradient(to right, #1565C0, #0D47A1)',
                },
              }}
            >
              Submit Complaint
            </Button>
          </Box>
        </form>
      </Paper>
    </Container>
  );
};

export default ComplaintRegisterForm;
