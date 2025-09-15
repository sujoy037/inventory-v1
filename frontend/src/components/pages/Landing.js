import React from "react";
import Header from "../Layout/Header";
import Footer from "../Layout/Footer";
import { Box, Typography } from "@mui/material";
import {
  SupervisedUserCircle, PeopleAlt, EmojiObjects,
  Archive, Article
} from "@mui/icons-material";
import SelfImprovementIcon from '@mui/icons-material/SelfImprovement';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import SecurityIcon from '@mui/icons-material/Security';
import DevicesIcon from '@mui/icons-material/Devices';
export default function LandingPage() {
  return (
    <>
      <Header />

      {/* HERO */}
      <div className="landing-hero d-flex align-items-center">
        <div className="container">
          <div className="row align-items-center g-4">
            {/* Left bullets (like your slide) */}
            <div className="col-lg-5">
              <h1 className="display-6 fw-bold text-primary">ASSET MANAGEMENT SYSTEM</h1>
              <h6 className="text-primary">Version 1.0</h6>
              <p className="lead text-muted">An integrated portal for all assets.</p>
              <ul className="list-unstyled fs-5">
                <li className="d-flex align-items-center mb-2">
                  <a href="/login" className="d-flex align-items-center text-decoration-none text-reset">
                    <PeopleAlt className="me-2 text-primary" /> Role Based System
                  </a>
                </li>
                <li className="d-flex align-items-center mb-2">
                  <a href="/login" className="d-flex align-items-center text-decoration-none text-reset">
                    <PeopleAlt className="me-2 text-primary" /> Smart Categorization
                  </a>
                </li>
                <li className="d-flex align-items-center mb-2">
                  <a href="/login" className="d-flex align-items-center text-decoration-none text-reset">
                    <Article className="me-2 text-primary" /> Automated Alerts
                  </a>
                </li>
                <li className="d-flex align-items-center mb-2">
                  <a href="/login" className="d-flex align-items-center text-decoration-none text-reset">
                    <SupervisedUserCircle className="me-2 text-primary" /> User-Friendly Interface
                  </a>
                </li>
                <li className="d-flex align-items-center mb-2">
                  <a href="/login" className="d-flex align-items-center text-decoration-none text-reset">
                    <EmojiObjects className="me-2 text-primary" /> Integration Ready
                  </a>
                </li>
                <li className="d-flex align-items-center mb-2">
                  <a href="/login" className="d-flex align-items-center text-decoration-none text-reset">
                    <Archive className="me-2 text-primary" /> Lifecycle Management
                  </a>
                </li>
              
              </ul>
              <a href="/login" className="btn btn-primary btn-lg mt-2">Sign in</a>
            </div>


            {/* Right “wheel” of features */}
            <div className="col-lg-6">
              <Box className="feature-wheel mx-auto">
                <div className="wheel-center shadow">
                  <Typography variant="h6" className="mb-0">AMS Portal</Typography>
                </div>

                <div className="wheel-item wheel-1"><SelfImprovementIcon /><span>Improved User Convenience</span></div>
                {/* <div className="wheel-item wheel-2"><TrendingUp /><span>Time Savings</span></div> */}
                <div className="wheel-item wheel-3"><SecurityIcon /><span>Enhanced Security</span></div>
                {/* <div className="wheel-item wheel-4"><WorkspacePremium /><span>Simplified IT Management</span></div> */}
                <div className="wheel-item wheel-5"><DevicesIcon /><span>Centralized Asset Tracking</span></div>
                {/* <div className="wheel-item wheel-6"><PeopleAlt /><span>Sentiment</span></div> */}
                <div className="wheel-item wheel-7"><AccessTimeIcon /><span>Time Savings</span></div>
                {/* <div className="wheel-item wheel-8"><EmojiObjects /><span>Successor Reco</span></div> */}
                {/* <div className="wheel-item wheel-9"><BarChart /><span>Claims FC</span></div> */}
              </Box>
            </div>
          </div>
        </div>
      </div>

      {/* small strip */}
      <div className="bg-light py-4">
        <div className="container text-center text-muted">
          <i className="bi bi-shield-check me-2"></i> Secure • Responsive • Modern UI
        </div>
      </div>

      <Footer />
    </>
  );
}
