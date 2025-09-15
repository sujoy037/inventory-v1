import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Box, CssBaseline, Toolbar, Typography } from "@mui/material";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { FaBars, FaUserCircle } from "react-icons/fa";
import "./Sidebar.css";
import { jwtDecode } from "jwt-decode";
import HomeIcon from "@mui/icons-material/Home";
import HistoryIcon from "@mui/icons-material/History";
import SettingsIcon from "@mui/icons-material/Settings";
import LogoutIcon from "@mui/icons-material/Logout";
import WestBengalEmblem from "../img/govtwblogo.png";
import EmojiPeopleIcon from "@mui/icons-material/EmojiPeople";
import CloseIcon from '@mui/icons-material/Close';

export default function DashboardLayout({ children }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [userInfo, setUserInfo] = useState({
    usr_nm: "",
    charge_nm: "",
    office_nm: "",
    hrms_code: "",
  });
  const [isUserInfoModalOpen, setIsUserInfoModalOpen] = useState(false);

  const navigate = useNavigate();
  const isAuthed = localStorage.getItem("auth") === "true";

  useEffect(() => {
    try {
      const token = localStorage.getItem("authToken");
      if (!token) throw new Error("Authentication token missing");

      const decoded = jwtDecode(token);
      console.log(decoded);
      
      setUserInfo({
        usr_nm: decoded.userName || "",
        charge_nm: decoded.chargeName || "",
        office_nm: decoded.officeName || "",
        hrms_code: decoded.hrmsCode || "", 
      });
    } catch (err) {
      console.error("Invalid token or decoding error:", err);
    }
  }, []);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  const handleLogout = () => {
    localStorage.removeItem("auth");
    localStorage.removeItem("usr_nm");
    localStorage.removeItem("usr_role");
    navigate("/login");
  };

  // 🔓 Decode JWT token from localStorage
  const token = localStorage.getItem("authToken");
  let userPayload = {};

  if (token) {
    try {
      userPayload = jwtDecode(token);
      // console.log(userPayload);
    } catch (err) {
      console.error("Failed to decode token", err);
    }
  }

  const toggleUserInfoModal = () => {
    setIsUserInfoModalOpen(!isUserInfoModalOpen);
  };

  return (
    <Box sx={{ display: "flex", position: "relative", minHeight: "100vh" }}>
      <CssBaseline />

      {/* Navbar */}
      <Navbar />

      {/* Sidebar */}
      <div className={`sidebar ${isSidebarOpen ? "open" : "closed"}`}>
        <div
          className="sidebar-header"
          style={{ display: "flex", alignItems: "center", gap: "10px" }}
        >
          {isSidebarOpen && (
            <>
              <img
                src={WestBengalEmblem}
                alt="WB Emblem"
                style={{ height: "50px" }}
              />
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  color: "white",
                  lineHeight: "1.2",
                }}
              >
                <span style={{ fontSize: "14px" }}>
                  Directorate of Commercial Taxes
                </span>
                <span style={{ fontSize: "12px" }}>Govt. of West Bengal</span>
              </div>
            </>
          )}
          <button
            className="menu-btn"
            onClick={toggleSidebar}
            aria-label="Toggle Sidebar"
            style={{
              marginLeft: "auto",
              color: "white",
              background: "none",
              border: "none",
            }}
          >
            <FaBars />
          </button>
        </div>

        <li
          style={{
            display: "flex",
            alignItems: "center",
            flexDirection: "column",
            textAlign: "center",
            marginBottom: "1rem",
            
          }}
        >
          <FaUserCircle style={{ fontSize: "24px", color: "white" }} />
          {isSidebarOpen && (
            <Typography
              variant="body2"
              sx={{
                color: "#fff0f0ff",
                wordWrap: "break-word",
                whiteSpace: "normal",
                maxWidth: "120px",
                mt: 1,
              }}
            >
              {userInfo.usr_nm}
            </Typography>
          )}
        </li>

        {/* User Info clickable item + Sidebar Menu*/}


        <ul
          className="sidebar-menu"
          style={{ listStyle: "none", padding: 0, margin: 0 }}
        >
          <li
            onClick={toggleUserInfoModal}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "8px 12px",
              cursor: "pointer",
              color: "white",
            }}
            title="View User Info"
          >
            <FaUserCircle style={{ fontSize: "24px" }} />
            {isSidebarOpen && <span>User Info</span>}
          </li>
          <li
            //onClick={() => navigate("/home")}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "8px 12px",
              cursor: "pointer",
            }}
          >
            <HomeIcon style={{ color: "white" }} />
            {isSidebarOpen && <span style={{ color: "white" }}>Home</span>}

          </li>

          <li
            onClick={() => navigate("/history")}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "8px 12px",
              cursor: "pointer",
            }}
          >
            <HistoryIcon style={{ color: "white" }} />
            {isSidebarOpen && isAuthed && (
              <span style={{ color: "white" }}>History</span>
            )}
          </li>
          <li
            onClick={() => navigate("/settings")}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "8px 12px",
              cursor: "pointer",
            }}
          >
            <SettingsIcon style={{ color: "white" }} />
            {isSidebarOpen && isAuthed && (
              <span style={{ color: "white" }}>Settings</span>
            )}
          </li>
          <li
            onClick={handleLogout}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "8px 12px",
              cursor: "pointer",
            }}
          >
            <LogoutIcon style={{ color: "white" }} />
            {isSidebarOpen && isAuthed && (
              <span style={{ color: "white" }}>Logout</span>
            )}
          </li>
        </ul>

        <li
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "8px 12px",
            color: "white",
            fontSize: "12px",
            opacity: 0.6,
          }}
        >
          VERSION 1.0
        </li>
      </div>

      {/* User Info Modal */}
      {isUserInfoModalOpen && (
        <div
          style={{
            position: "fixed",
            top: "70px",
            left: isSidebarOpen ? "240px" : "60px",
            backgroundColor: "#1976d2",
            color: "white",
            padding: "16px",
            borderRadius: "8px",
            boxShadow: "0 2px 10px rgba(0,0,0,0.3)",
            zIndex: 10000,
            width: "280px",
            maxWidth: "90vw",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "12px",
            }}
          >
            <strong>User Info</strong>
            <button
              onClick={toggleUserInfoModal}
              style={{
                background: "none",
                border: "none",
                color: "white",
                cursor: "pointer",
                fontSize: "18px",
                lineHeight: 1,
              }}
              aria-label="Close User Info Modal"
            >
              <CloseIcon />
            </button>
          </div>

          <ul style={{ listStyle: "none", padding: 0, margin: 0, fontSize: "14px" }}>
            <li><strong>Name:</strong> {userPayload.userName || "-"}</li>
            <li><strong>GPF No:</strong> {userPayload.gpfNo || "-"}</li>
            <li><strong>HRMS No:</strong> {userPayload.hrmsCode || "-"}</li>
            <li><strong>Office:</strong> {userPayload.officeName || userPayload.officeCode || "-"}</li>
            <li><strong>Roles:</strong> {userPayload.roles?.join(", ") || "-"}</li>
          </ul>
        </div>
      )}

      {/* Main Content */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          mt: "64px", // header height
          mb: "60px", // footer height
          ml: isSidebarOpen ? "240px" : "60px",
          transition: "margin-left 0.3s ease",
          position: "relative",
          backgroundColor: "#fff",
          overflow: "hidden",
        }}
      >
        <Toolbar />
        <Box display="flex" alignItems="center" gap={1} mb={2}>
          <EmojiPeopleIcon color="primary" />
          <Typography variant="h6" gutterBottom>
            Welcome !
          </Typography>
        </Box>

        {children}

        {/* Lower left curved waves */}
        <svg
          viewBox="0 0 400 150"
          preserveAspectRatio="none"
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            width: "100%",
            height: "150px",
            zIndex: 0,
          }}
        >
          <path
            d="M0 150 Q100 50 200 100 T400 75 L400 150 Z"
            fill="#1976d2"
            fillOpacity="0.6"
          />
          <path
            d="M0 140 Q120 60 220 110 T400 80 L400 150 Z"
            fill="#1565c0"
            fillOpacity="0.4"
          />
          <path
            d="M0 130 Q140 70 240 120 T400 85 L400 150 Z"
            fill="#0d47a1"
            fillOpacity="0.3"
          />
        </svg>

        {/* Upper full width curved waves from right to left */}
        <svg
          viewBox="0 0 400 100"
          preserveAspectRatio="none"
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100px",
            zIndex: 0,
            overflow: "visible",
          }}
        >
          <path
            d="M400 0 Q320 40 200 30 T0 40 L0 0 Z"
            fill="#1976d2"
            fillOpacity="0.3"
          />
          <path
            d="M400 10 Q320 50 200 40 T0 50 L0 0 Z"
            fill="#1565c0"
            fillOpacity="0.2"
          />
          <path
            d="M400 20 Q320 60 200 50 T0 60 L0 0 Z"
            fill="#0d47a1"
            fillOpacity="0.1"
          />
        </svg>
      </Box>

      {/* Footer */}
      <Footer />
    </Box>
  );
}
