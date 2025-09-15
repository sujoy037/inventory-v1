
import React from "react";
import { AppBar, Toolbar, Typography, Box } from "@mui/material";


// NOTE: You must replace these with the correct paths to your images
import NationalEmblem from '../img/indiangovt.png'; // Path to the Ashoka Chakra/National Emblem
import WestBengalEmblem from '../img/govtwblogo.png'; // Path to the West Bengal Emblem

// Define the custom dark blue color (similar to the image)
const HEADER_BLUE = "#1a3366";

export default function Header() {
 
  return (
    <Box sx={{ flexGrow: 1 }}>
      {/* --------------------- Main Blue Header Bar --------------------- */}
      <AppBar 
        position="sticky" 
        elevation={2}
        // Override default MUI color with the custom dark blue
        sx={{ backgroundColor: HEADER_BLUE }} 
      >
        <Toolbar 
          sx={{ 
            minHeight: '100px', // Ensure enough vertical space for the text/logos
            padding: { xs: '10px 10px', md: '10px 20px' },
            // Use flexbox to align the three main sections (Left Logo | Center Text | Right Logo)
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          
          {/* 1. Left Emblem (National Emblem) */}
          <Box sx={{ width: { xs: 50, md: 80 }, height: { xs: 50, md: 80 }, flexShrink: 0 }}>
            <img 
              src={NationalEmblem} 
              alt="National Emblem of India" 
              style={{ width: '100%', height: '100%', objectFit: 'contain' }} 
            />
          </Box>

          {/* 2. Center Text Content */}
          <Box 
            textAlign="center" 
            sx={{ 
              flexGrow: 1, 
              padding: '0 20px', 
              color: 'white', // Ensure text is white
            }}
          >
            {/* Directorate of Commercial Taxes */}
            <Typography 
              variant="h4" 
              component="h1"
              sx={{ 
                fontWeight: 500, 
                fontSize: { xs: '1.5rem', sm: '1.8rem', md: '2.2rem' },
                lineHeight: 1.2,
                mt: 0
              }}
            >
              Directorate of Commercial Taxes
            </Typography>
            
            {/* Government of West Bengal */}
            <Typography 
              variant="h5" 
              component="p"
              sx={{ 
                fontWeight: 400, 
                fontSize: { xs: '1.1rem', sm: '1.3rem', md: '1.5rem' },
                letterSpacing: '1px',
                mt: 0.5
              }}
            >
              Government of West Bengal
            </Typography>
          </Box>

          {/* 3. Right Emblem (West Bengal Emblem) */}
          <Box sx={{ width: { xs: 50, md: 80 }, height: { xs: 50, md: 80 }, flexShrink: 0 }}>
            <img 
              src={WestBengalEmblem} 
              alt="Government of West Bengal Emblem" 
              style={{ width: '100%', height: '100%', objectFit: 'contain' }} 
            />
          </Box>

        </Toolbar>
      </AppBar>

      {/* --------------------- Red Important Notice Bar --------------------- */}
      {/*<Box
        sx={{
          backgroundColor: '#f0f0f0', // Light gray background
          color: 'red', // Red text color
          textAlign: 'center',
          padding: '8px 20px',
          fontSize: { xs: '0.8rem', sm: '1rem' },
          fontWeight: 'bold',
          letterSpacing: '0.5px',
          borderTop: '1px solid #ccc',
        }}
      >
         *** IMPORTANT NO NEED TO SUBMIT PAPER COPY OF PROFESSION TAX RETURN AT CTD G.O. *** 
      </Box>*/}
    </Box>
  );
}