import React, { useState } from "react";
import { Card, CardContent, Typography } from "@mui/material";
import {

  Store,
  ReportProblem,
  DashboardCustomize,


} from "@mui/icons-material";

import DashboardLayout from "../../Layout/DashboardLayout";
import EmployeeAssetModal from "./EmployeeAssetModal";
import ComplainModal from "../../modals/Complaint/ComplainModal";


export default function EmployeeDashboard() {
  const [showAssetsPages, setshowAssetsPages] = useState(false);
  const showAssetsPagesList = [
    "View All Assigned Assets",
    "Assign Assets Release",
    "Request For New Assets"

  ];

  const [showComplaints, setshowComplaints] = useState(false);
  const showComplaintsPages = ["Complain Register"];


  
  return (
    <DashboardLayout role="Admin">
      {/* Main Content */}
      <div className="dashboard-content container my-4">
        <DashboardCustomize color="primary" fontSize="large" />
        <h2 className="mb-3" style={{ color: "blue" }}>
          Employee Dashboard
        </h2>

        {/* Top cards */}
        <div className="row g-3 mb-3 d-flex align-items-stretch">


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
            <EmployeeAssetModal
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

        </div>
      </div>
    </DashboardLayout>
  );
}
