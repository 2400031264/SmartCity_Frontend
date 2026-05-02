import React, { useState } from "react";
import { AppProvider, useApp } from "./context/AppContext";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import UserDashboard from "./pages/UserDashboard";
import SearchCityDetails from "./pages/SearchCityDetails";
import ReportIssue from "./pages/ReportIssue";
import ViewAmenities from "./pages/ViewAmenities";
import AdminDashboard from "./pages/AdminDashboard";
import ManageCityInfo from "./pages/ManageCityInfo";
import PublicServicesAdmin from "./pages/PublicServicesAdmin";
import InfrastructureAdmin from "./pages/InfrastructureAdmin";
import AdminUsers from "./pages/AdminUsers";
import TransportServices from "./pages/TransportServices";
import EmergencyServices from "./pages/EmergencyServices";
import EnvironmentPage from "./pages/EnvironmentPage";
import UtilitiesPage from "./pages/UtilitiesPage";
import IssueTrackerAdmin from "./pages/IssueTrackerAdmin";
import AnalyticsPage from "./pages/AnalyticsPage";

function AppContent() {
  const { currentUser, loading } = useApp();
  const [authPage, setAuthPage] = useState("login");
  const [currentPage, setCurrentPage] = useState("dashboard");

  if (!currentUser) {
    return authPage === "login"
      ? <LoginPage onNavigateRegister={() => setAuthPage("register")} />
      : <RegisterPage onNavigateLogin={() => setAuthPage("login")} />;
  }

  const isAdmin = currentUser.role === "ADMIN" || currentUser.role === "admin";

  const renderPage = () => {
    if (isAdmin) {
      switch (currentPage) {
        case "dashboard":      return <AdminDashboard onNavigate={setCurrentPage} />;
        case "users":          return <AdminUsers />;
        case "manage":         return <ManageCityInfo />;
        case "services":       return <PublicServicesAdmin />;
        case "infrastructure": return <InfrastructureAdmin />;
        case "issues":         return <IssueTrackerAdmin />;
        case "analytics":      return <AnalyticsPage />;
        default:               return <AdminDashboard />;
      }
    }
    switch (currentPage) {
      case "dashboard":   return <UserDashboard onNavigate={setCurrentPage} />;
      case "search":      return <SearchCityDetails />;
      case "report":      return <ReportIssue />;
      case "amenities":   return <ViewAmenities />;
      case "transport":   return <TransportServices />;
      case "emergency":   return <EmergencyServices />;
      case "environment": return <EnvironmentPage />;
      case "utilities":   return <UtilitiesPage />;
      default:            return <UserDashboard onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <Sidebar currentPage={currentPage} onNavigate={setCurrentPage} isAdmin={isAdmin} />
      <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
        <Navbar />
        <div style={{ flex: 1, background: "#f8f7ff", overflowY: "auto" }}>
          {loading
            ? <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100%", fontSize: "18px", color: "#666" }}><div style={{ textAlign:"center" }}><div style={{ fontSize:"48px",marginBottom:"16px" }}>🏙️</div><div style={{ fontSize:"16px",fontWeight:"600",color:"#7c3aed" }}>Loading Smart City Data...</div></div></div>
            : renderPage()}
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return <AppProvider><AppContent /></AppProvider>;
}
