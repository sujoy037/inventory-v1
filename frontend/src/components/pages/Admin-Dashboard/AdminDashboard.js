import React, { useState } from "react";
import { Card, CardContent, Typography } from "@mui/material";
import {

  Store,
  ReportProblem,
  DashboardCustomize,


} from "@mui/icons-material";

import DashboardLayout from "../../Layout/DashboardLayout";
import AdminAssetModal from "./AdminAssetModal&Forms/AdminAssetModal";
import ComplainModal from "../../modals/Complaint/ComplainModal";
import ChatIcon from '@mui/icons-material/Chat';
import CommentFormWithPendingListModal from "../../modals/chat/CommentFormWithPendingListModal";


export default function AdminDashboard() {
  const [showAssetsPages, setshowAssetsPages] = useState(false);
  const showAssetsPagesList = [
    "Assign Asset to Users",
    "View All Assigned Assets",
    "Un-Assign Assets For Transfer",
    "Request For New Assets Approval",
    "Un-Assign Assets to Users"

  ];

  const [showComplaints, setshowComplaints] = useState(false);
  const showComplaintsPages = [
    "New Complain Register",
    "Complain History"

  ];

  const [showCommunication, setshowCommunication] = useState(false);
  const showCommunicationPages = [
    "New Comunication with ISD",
    "Old Comunication with ISD"

  ];
  const usrCd = "shyamalc";
  const postingCd = "1120240000";

  return (
    <DashboardLayout role="Admin">
      {/* Main Content */}
      <div className="dashboard-content container my-4">
        <DashboardCustomize color="primary" fontSize="large" />
        <h2 className="mb-3" style={{ color: "blue" }}>
          Custodian Dashboard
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
            <AdminAssetModal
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

          {/* <div className="col-md-4">

            <Card
              className="h-100 shadow"
              onClick={() => setshowCommunication(true)} // ✅ clicking card opens modal
              style={{ cursor: "pointer" }}
            >
              <CardContent>
                <ChatIcon color="primary" fontSize="large" />
                <Typography variant="h5">Communication With ISD</Typography>
                <Typography className="text-muted">
                  List of The Communication with ISD
                </Typography>
              </CardContent>
            </Card>
            <CommentFormWithPendingListModal
              open={showCommunication}
              handleClose={() => setshowCommunication(false)}
              apps={showCommunicationPages}
              usrCd={usrCd}
              postingCd={postingCd}
            />

          </div> */}
         <div className="col-md-4">
  <Card
    className="h-100 shadow"
    onClick={() => setshowCommunication(true)} // ✅ clicking card opens modal
    style={{ cursor: "pointer" }}
  >
    <CardContent>
      <ChatIcon color="primary" fontSize="large" />
      <Typography variant="h5">Communication With ISD</Typography>
      <Typography className="text-muted">
        List of The Communication with ISD
      </Typography>
    </CardContent>
  </Card>

  {/* Pass the logged-in user's usrCd */}
  {/* Pass the logged-in user's postingCd, can be empty string if not applicable */}
  <CommentFormWithPendingListModal
    open={showCommunication}
    handleClose={() => setshowCommunication(false)}
    apps={showCommunicationPages}
    usrCd={usrCd}
    postingCd={postingCd}
  />
</div>



        </div>
      </div>
    </DashboardLayout>
  );
}
