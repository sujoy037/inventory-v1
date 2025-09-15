import React, { useState } from "react";
import { Card, CardContent, Typography } from "@mui/material";
import {
  PeopleAlt,
  Store,
  ReportProblem,
  DashboardCustomize,
  Inventory,
  Task,
  PublishedWithChanges,
} from "@mui/icons-material";
import G2GModal from "../../modals/G2GModal";
import UsersDetailsModal from "../../modals/UsersDetailsModal";
import DashboardLayout from "../../Layout/DashboardLayout";
import AssetModal from "../../modals/Asset/AssetModal";
import StoreModal from "../../modals/Store/StoreModal";
import UserRoleModal from "../../modals/Users/UserRoleModal";
import ComplainModal from "../../modals/Complaint/ComplainModal";

export default function Dashboard() {
  const [showG2GApps, setShowG2GApps] = useState(false);
  const g2gApplications = ["AES_Intranet"];


  const [showUserRole, setShowUserRole] = useState(false);
  const showUserRoleList = [
    "User Role Create",
    "User Role List",


  ];
  const [showAssetsPages, setshowAssetsPages] = useState(false);
  const showAssetsPagesList = [
    "View All Assigned Assets",
    "Assign Assets",
    "Asset Repair",
    "Transfer Assets",
  ];
  const [showInventoryPages, setshowInventoryPages] = useState(false);
  const showInventoryPagesList = [
    "Inventory Category Register",
    "Inventory Category List",
    "Inventory Sub Category Register",
    "Inventory Sub Category List",
    "Inventory Location Register",
    "Inventory Location List",
    "Inventory Vendor Registration",
    "Inventory Vendor List",
    "Inventory Register Form",
    "Inventory Asset List",
  ];
  // User list (later you’ll fetch this from backend/database)
  const [openUserModal, setOpenUserModal] = useState(false);
  const users = [
    { username: "rabindranathpal", fullName: "RABINDRANATH PAL" },
    {
      username: "biplabKbhattacharjee@Gmail.com",
      fullName: "BIPLAB KUMAR BHATTACHARJEE",
    },
    { username: "santanude1975", fullName: "SRI SANTANU DE" },
    { username: "upeltudu123", fullName: "UPEL TUDU" },
    { username: "SHREYACOMTAX", fullName: "SHREYA SARKAR" },
    { username: "jiauddin_ahmed", fullName: "JIAUDDIN AHMED" },
  ];

  const [showComplaints, setshowComplaints] = useState(false);
  const showComplaintsPages = ["Complain Register"];

  return (
    <DashboardLayout role="ISD">
      {/* Main Content */}
      <div className="dashboard-content container my-4">
        <DashboardCustomize color="primary" fontSize="large" />
        <h2 className="mb-3" style={{ color: "blue" }}>
          ISD Dashboard
        </h2>



        {/* Top cards */}
        <div className="row g-3 mb-3 d-flex align-items-stretch">
          <div className="col-md-4">
            {/* User Details Card */}
            <Card
              className="h-100 shadow"
              onClick={() => setShowUserRole(true)} // ✅ clicking card opens modal
              style={{ cursor: "pointer" }}
            >
              <CardContent>
                <PeopleAlt color="primary" fontSize="large" />
                <Typography variant="h5">Users</Typography>
                <Typography className="text-muted">
                  List of The All Users
                </Typography>
              </CardContent>
            </Card>
            <UserRoleModal
              open={showUserRole}
              handleClose={() => setShowUserRole(false)}
              apps={showUserRoleList}
            />
            {/* ✅ Full modal with all users */}
            <UsersDetailsModal
              open={openUserModal}
              handleClose={() => setOpenUserModal(false)}
              users={users}
            />
          </div>

          <div className="col-md-4">
            {/* User Details Card */}
            <Card
              className="h-100 shadow"
              onClick={() => setshowAssetsPages(true)} // ✅ clicking card opens modal
              style={{ cursor: "pointer" }}
            >
              <CardContent>
                <Store color="primary" fontSize="large" />
                <Typography variant="h5">Assets</Typography>
                <Typography className="text-muted">
                  Assets Details List with Assign , Transfer, etc..
                </Typography>
              </CardContent>
            </Card>
            <AssetModal
              open={showAssetsPages}
              handleClose={() => setshowAssetsPages(false)}
              apps={showAssetsPagesList}
            />
          </div>

          <div className="col-md-4">

            <Card
              className="h-100 shadow"
              onClick={() => setshowComplaints(true)} // ✅ clicking card opens modal
              style={{ cursor: "pointer" }}
            >
              <CardContent>
                <ReportProblem color="error" fontSize="large" />
                <Typography variant="h5">Complaints</Typography>
                <Typography className="text-muted">
                  List of The All User's Complaints
                </Typography>
              </CardContent>
            </Card>
            <ComplainModal
              open={showComplaints}
              handleClose={() => setshowComplaints(false)}
              apps={showComplaintsPages}
            />

          </div>

          <div className="col-md-4">
            {/* User Details Card */}
            <Card
              className="h-100 shadow"
              onClick={() => setShowG2GApps(true)} // ✅ clicking card opens modal
              style={{ cursor: "pointer" }}
            >
              <CardContent>
                <Task color="success" fontSize="large" />
                <Typography variant="h5">Report</Typography>
                <Typography className="text-muted">
                  List of The All Reports
                </Typography>
              </CardContent>
            </Card>
            <G2GModal
              open={showG2GApps}
              handleClose={() => setShowG2GApps(false)}
              apps={g2gApplications}
            />
            {/* ✅ Full modal with all users */}
            <UsersDetailsModal
              open={openUserModal}
              handleClose={() => setOpenUserModal(false)}
              users={users}
            />
          </div>

          <div className="col-md-4">
            {/* User Details Card */}
            <Card
              className="h-100 shadow"
              onClick={() => setshowInventoryPages(true)} // ✅ clicking card opens modal
              style={{ cursor: "pointer" }}
            >
              <CardContent>
                <Inventory color="success" fontSize="large" />
                <Typography variant="h5">Inventory</Typography>
                <Typography className="text-muted">
                  List of The All Stock Details with Categories and
                  Sub-Categories
                </Typography>
              </CardContent>
            </Card>
            <StoreModal
              open={showInventoryPages}
              handleClose={() => setshowInventoryPages(false)}
              apps={showInventoryPagesList}
            />
          </div>

          <div className="col-md-4">
            {/* User Details Card */}
            <Card
              className="h-100 shadow"
              onClick={() => setShowG2GApps(true)} // ✅ clicking card opens modal
              style={{ cursor: "pointer" }}
            >
              <CardContent>
                <PublishedWithChanges color="primary" fontSize="large" />
                <Typography variant="h5">Status</Typography>
                <Typography className="text-muted">
                  All Status Details of The System
                </Typography>
              </CardContent>
            </Card>
            <G2GModal
              open={showG2GApps}
              handleClose={() => setShowG2GApps(false)}
              apps={g2gApplications}
            />
            {/* ✅ Full modal with all users */}
            <UsersDetailsModal
              open={openUserModal}
              handleClose={() => setOpenUserModal(false)}
              users={users}
            />
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
