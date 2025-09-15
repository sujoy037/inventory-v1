import React, { useState } from "react";
import {
  Modal,
  Box,
  Typography,
  IconButton,
  Button,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import DomainVerificationIcon from "@mui/icons-material/DomainVerification";

const G2GModal = ({ open, handleClose, apps }) => {
  const [showTable, setShowTable] = useState(false);

  return (
    <Modal open={open} onClose={handleClose}>
      <Box
        sx={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "80%",
          bgcolor: "background.paper",
          borderRadius: 2,
          boxShadow: 24,
          p: 3,
          maxHeight: "80vh",
          overflowY: "auto",
        }}
      >
        {/* Header with Close Button */}
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
          <Box
            sx={{
              border: '2px solid #d8dfe7ff',     // MUI primary blue
              borderRadius: 2,
              padding: 1,
              backgroundColor: '#1a3366',      // Dark blue background
              textAlign: 'center',             // Center content
              width: '100%',                   // Full width of modal content
            }}
          >
            <Typography
              variant="h6"
              sx={{
                color: 'white',                // White text
                textTransform: 'uppercase',   // All caps
              }}
            >
              Manage Your Assets
            </Typography>
          </Box>

          <IconButton onClick={handleClose}>
            <CloseIcon />
          </IconButton>
        </Box>

        {!showTable ? (
          <>
            {/* First 5 apps in grid */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(5, 1fr)",
                gap: "20px",
                justifyItems: "center",
              }}
            >
              {apps.slice(0, 5).map((app, index) => (
                <div key={index} style={{ textAlign: "center" }}>
                  <DomainVerificationIcon fontSize="large" color="primary" />
                  <p className="mb-0">{app}</p>
                </div>
              ))}
            </div>

            {/* More button */}
            <Box textAlign="center" mt={3}>
              <Button variant="outlined" onClick={() => setShowTable(true)}>
                More
              </Button>
            </Box>
          </>
        ) : (
          <>
            {/* Table view for all apps */}
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>#</TableCell> {/* ✅ Serial number column */}
                  <TableCell>App Name</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {apps.map((app, index) => (
                  <TableRow key={index}>
                    {/* Serial Number */}
                    <TableCell>{index + 1}</TableCell>

                    {/* App with Icon */}
                    <TableCell>
                      <Box display="flex" alignItems="center" gap={1}>
                        <DomainVerificationIcon color="primary" />
                        {app}
                      </Box>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>

            {/* Back button */}
            <Box textAlign="center" mt={3}>
              <Button variant="outlined" color="secondary" onClick={() => setShowTable(false)}>
                Back
              </Button>
            </Box>
          </>
        )}
      </Box>
    </Modal>
  );
};

export default G2GModal;
