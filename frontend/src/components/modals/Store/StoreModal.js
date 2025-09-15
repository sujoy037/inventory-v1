import React, { useState } from 'react';
import {
    Modal,
    Box,
    Typography,
    IconButton,
    Button,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import DomainVerificationIcon from '@mui/icons-material/DomainVerification';
import ListAltIcon from '@mui/icons-material/ListAlt';
import CategoryIcon from '@mui/icons-material/Category';
import FolderOpenIcon from '@mui/icons-material/FolderOpen';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import StorefrontIcon from '@mui/icons-material/Storefront';
import PeopleIcon from '@mui/icons-material/People';
import InventoryIcon from '@mui/icons-material/Inventory';
import FormatListBulletedIcon from '@mui/icons-material/FormatListBulleted';
import InventoryCategoryRegisterForm from '../Store/InventoryCategoryRegisterForm';
import InventoryCategoryList from '../Store/InventoryCategoryList';
import InventorySubCategoryRegisterForm from '../Store/InventorySubCategoryRegisterForm';
import InventorySubCategoryList from '../Store/InventorySubCategoryList';
import InventoryLocationRegisterForm from '../Store/InventoryLocationRegisterForm';
import InventoryLocationList from '../Store/InventoryLocationList';
import InventoryVendorRegistrationForm from '../Store/InventoryVendorRegistrationForm';
import InventoryVendorList from '../Store/InventoryVendorList';
import InventoryRegisterForm from '../Store/InventoryRegisterForm';
import InventoryAssetList from '../Store/InventoryAssetList';


const iconMap = {
    "Inventory Category Register": <CategoryIcon color="primary" />,
    "Inventory Category List": <ListAltIcon color="primary" />,
    "Inventory Sub Category Register": <FolderOpenIcon color="primary" />,
    "Inventory Sub Category List": <ListAltIcon color="primary" />,
    "Inventory Location Register": <LocationOnIcon color="primary" />,
    "Inventory Location List": <ListAltIcon color="primary" />,
    "Inventory Vendor Registration": <StorefrontIcon color="primary" />,
    "Inventory Vendor List": <PeopleIcon color="primary" />,
    "Inventory Register Form": <InventoryIcon color="primary" />,
    "Inventory Asset List": <FormatListBulletedIcon color="primary" />,
};

const StoreModal = ({ open, handleClose, apps }) => {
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
                            Manage Your Assets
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
                                    {iconMap[app] || <DomainVerificationIcon color="primary" />}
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
                    {selectedApp === "Inventory Category Register" && (
                        <InventoryCategoryRegisterForm onSuccess={closeNestedModal} />
                    )}

                    {selectedApp === "Inventory Category List" && (
                        <InventoryCategoryList onSuccess={closeNestedModal} />
                    )}

                    {selectedApp === "Inventory Sub Category Register" && (
                        <InventorySubCategoryRegisterForm onSuccess={closeNestedModal} />
                    )}

                    {selectedApp === "Inventory Sub Category List" && (
                        <InventorySubCategoryList onSuccess={closeNestedModal} />
                    )}

                    {selectedApp === "Inventory Location Register" && (
                        <InventoryLocationRegisterForm onSuccess={closeNestedModal} />
                    )}

                    {selectedApp === "Inventory Location List" && (
                        <InventoryLocationList onSuccess={closeNestedModal} />
                    )}

                    {selectedApp === "Inventory Vendor Registration" && (
                        <InventoryVendorRegistrationForm onSuccess={closeNestedModal} />
                    )}

                    {selectedApp === "Inventory Vendor List" && (
                        <InventoryVendorList onSuccess={closeNestedModal} />
                    )}

                    {selectedApp === "Inventory Register Form" && (
                        <InventoryRegisterForm onSuccess={closeNestedModal} />
                    )}

                    {selectedApp === "Inventory Asset List" && (
                        <InventoryAssetList onSuccess={closeNestedModal} />
                    )}


                </Box>
            </Modal>

        </>
    );
};

export default StoreModal;
