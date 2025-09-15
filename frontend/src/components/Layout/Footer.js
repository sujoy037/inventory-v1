import React from "react";
import { Box, Typography } from "@mui/material";

export default function Footer() {
  return (
    <Box
      sx={{
        position: "fixed",
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: "#1a3366", // You can use the theme color
        color: "white",
        textAlign: "center",
        py: 1.3,
        mt: 5,
      }}
    >
      <Typography variant="body2">
        Design & Developed by ISD CTD Software Developer Team
      </Typography>
      <Typography variant="body2">
        © 2025 My Portal • All Rights Reserved
      </Typography>
    </Box>
  );
}
