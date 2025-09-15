import React, { useState } from 'react';
import {
    Modal,
    Box,
    Typography,
    IconButton,

} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import HowToRegIcon from '@mui/icons-material/HowToReg';
import ComplaintRegisterForm from './ComplaintRegisterForm';


const iconMap = {
    "New Complain Register": <HowToRegIcon color="primary" />,
    "Complain History": <HowToRegIcon color="primary" />

};

const ComplainModal = ({ open, handleClose, apps }) => {
    const [selectedApp, setSelectedApp] = useState(null);
    const [showNestedModal, setShowNestedModal] = useState(false);

    const handleAppClick = (app) => {
        setSelectedApp(app);
        setShowNestedModal(true);
    };

    const closeNestedModal = () => {
        setShowNestedModal(false);
        setSelectedApp(null);
    };

    return (
        <>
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
                    <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
                        <Typography variant="h6" sx={{ color: 'primary.main', textTransform: 'uppercase' }}>
                            Manage Your Complain
                        </Typography>
                        <IconButton onClick={handleClose}>
                            <CloseIcon />
                        </IconButton>
                    </Box>

                    <Box
                        sx={{
                            display: "grid",
                            gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
                            gap: 2,
                            justifyItems: "center",
                        }}
                    >
                        {apps.map((app, index) => (
                            <Box
                                key={index}
                                onClick={() => handleAppClick(app)}
                                sx={{
                                    cursor: "pointer",
                                    border: "1px solid #ccc",
                                    borderRadius: 2,
                                    padding: 2,
                                    width: "100%",
                                    textAlign: "center",
                                    "&:hover": { backgroundColor: "#f5f5f5" },
                                }}
                            >
                                <Box sx={{ fontSize: 40, mb: 1 }}>
                                    {iconMap[app] || <HowToRegIcon color="primary" />}
                                </Box>
                                <Typography variant="body1">{app}</Typography>
                            </Box>
                        ))}
                    </Box>
                </Box>
            </Modal>

            {/* Nested Modal for forms */}
            <Modal open={showNestedModal} onClose={closeNestedModal}>
                <Box
                    sx={{
                        position: "absolute",
                        top: "50%",
                        left: "50%",
                        transform: "translate(-50%, -50%)",
                        width: "80%",
                        maxHeight: "80vh",
                        bgcolor: "background.paper",
                        borderRadius: 2,
                        boxShadow: 24,
                        p: 4,
                        overflowY: "auto",
                        color: 'primary.main',
                        textTransform: 'uppercase'
                    }}
                >
                    <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
                        <Typography variant="h6" sx={{ textTransform: "capitalize" }}>
                            {selectedApp}
                        </Typography>
                        <IconButton onClick={closeNestedModal}>
                            <CloseIcon />
                        </IconButton>
                    </Box>

                    {/* Conditional rendering based on selected inventory app */}
                    {selectedApp === "New Complain Register" && (
                        <ComplaintRegisterForm onSuccess={closeNestedModal} />
                    )}
                     {/* {selectedApp === "Complain History" && (
                        <ComplaintRegisterForm onSuccess={closeNestedModal} />
                    )} */}





                </Box>
            </Modal>

        </>
    );
};

export default ComplainModal;
