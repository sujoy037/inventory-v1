// src/components/AppsModal.js
import React from "react";
import { Modal, Box, Typography, IconButton } from "@mui/material";
import AppsIcon from "@mui/icons-material/Apps";
import CloseIcon from "@mui/icons-material/Close";

const modalStyle = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: "80%",
  maxHeight: "80vh",
  bgcolor: "background.paper",
  boxShadow: 24,
  borderRadius: "10px",
  p: 3,
  overflowY: "auto",
};

const AppsModal = ({ open, handleClose, apps }) => {
  return (
    <Modal open={open} onClose={handleClose}>
      <Box sx={modalStyle}>
        {/* Header with title + close button */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <Typography variant="h6">List of Applications</Typography>
          <IconButton onClick={handleClose}>
            <CloseIcon />
          </IconButton>
        </div>

        {/* Table */}
        <div className="table-responsive mt-3">
          <table className="table table-striped table-hover">
            <thead className="table-light">
              <tr>
                <th>#</th>
                <th>Application</th>
              </tr>
            </thead>
            <tbody>
              {apps.map((app, index) => (
                <tr key={app}>
                  <td>{index + 1}</td>
                  <td>
                    <AppsIcon
                      fontSize="small"
                      color="primary"
                      style={{ marginRight: "8px" }}
                    />
                    {app}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Box>
    </Modal>
  );
};

export default AppsModal;
