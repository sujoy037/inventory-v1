const express = require('express');
const session = require('express-session');
const cors = require('cors');
require('dotenv').config();

// Importing route files
const rolesRoutes = require('./routes/userRoutes/rolesRoutes');
const statusRoutes = require('./routes/userRoutes/statusRoutes');
const userCdRoutes = require('./routes/userRoutes/userCdRoutes');
const circleRoutes = require('./routes/othersRoutes/circleRoutes');
const chargeRoutes = require('./routes/othersRoutes/chargeRoutes');
const designationcdRoutes = require('./routes/othersRoutes/designationcdRoutes');
const distcdRoutes = require('./routes/othersRoutes/distcdRoutes');
const officecdRoutes = require('./routes/othersRoutes/officecdRoutes');
const allofficeRoutes=require('./routes/othersRoutes/allofficeRoutes')


//Importing route files stoke
const categoryRoutes=require('./routes/stockRoutes/categoryRoutes')
const subcategoryRoutes=require('./routes/stockRoutes/subcategoryRoutes')
const vendorRoutes=require('./routes/stockRoutes/vendorsRoutes')
const locationRoutes=require('./routes/stockRoutes/locationRoutes')
const assetsRoutes=require('./routes/stockRoutes/assetRoutes')


// login
const userRoutes = require('./routes/userRoutes/userRoutes')

// Role assign
const userRoleStatusRoutes = require('./routes/userRoutes/userRoleStatusRoutes');


//asset
const assetRoutes=require('./routes/assetRoutes/AssignedAssetRoutes')

const assetAssignUserRoutes=require('./routes/assetRoutes/assetAssignUserRoutes')

//complain
const assetRoutesComplain=require('./routes/assetRoutes/assetComplaintRoutes')


const app = express();
const PORT = process.env.PORT || 5001;
app.use(express.json());

// Session configuration
app.use(session({
  secret: process.env.SESSION_SECRET || 'defaultSecret',
  resave: false,
  saveUninitialized: true,
}));

// Referrer-Policy header middleware
app.use((req, res, next) => {
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  next();
});

// CORS configuration
app.use(cors({
  origin: [
    'http://localhost:3001',
    'http://10.153.46.49:3001'
  ],
  methods: 'GET,POST,PUT,DELETE',
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.get('/api', (req, res) => {
  res.json({ message: 'Hello from API!' });
});

// Use all routes
app.use('/api', rolesRoutes);
app.use('/api', statusRoutes);
app.use('/api', userCdRoutes);
app.use('/api', circleRoutes);
app.use('/api', chargeRoutes);
app.use('/api', designationcdRoutes);
app.use('/api', distcdRoutes);
app.use('/api', officecdRoutes);
app.use('/api', userRoutes);
app.use('/api', userRoleStatusRoutes);
app.use('/api',allofficeRoutes)


app.use('/api',categoryRoutes)
app.use('/api',subcategoryRoutes)
app.use('/api',vendorRoutes)
app.use('/api',locationRoutes)
app.use('/api',assetsRoutes)



app.use('/api',assetRoutes)
app.use('/api',assetRoutesComplain)
app.use('/api',assetAssignUserRoutes)


app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  
});
// app.listen(PORT, '0.0.0.0', () => {
//   console.log(`Server is running on http://10.153.46.49:${PORT}`);
// });