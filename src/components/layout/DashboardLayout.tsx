/** @format */

import { ReactNode, useState, useCallback } from "react";
import { Box, CircularProgress, Typography } from "@mui/material";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import { useAuth } from "../context/AuthContext";
import AlertManager from "../alerts/AlertManager";

interface DashboardLayoutProps {
  children: ReactNode;
}

const Loader: React.FC = () => {
  return (
    <Box
      sx={{
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <CircularProgress />
      <Typography variant="body1" sx={{ mt: 2 }}>
        Loading...
      </Typography>
    </Box>
  );
};

const DashboardLayout = ({ children }: DashboardLayoutProps) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleDrawerToggle = useCallback(() => {
    setMobileOpen(prev => !prev);
  }, []);

  const { loading, initialLoadComplete } = useAuth();
  
  if (loading && !initialLoadComplete) {
    return <Loader />;
  }

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        position: "relative",
        overflowX: "hidden",
        backgroundColor: "#f8fafc",
      }}
    >
      <Box
        sx={{
          position: "fixed",
          width: "100%",
          height: "100%",
          pointerEvents: "none",
          zIndex: 0,
          "&::before": {
            content: '""',
            position: "absolute",
            width: { xs: "200px", md: "300px" },
            height: { xs: "200px", md: "300px" },
            background: "radial-gradient(circle, rgba(0, 119, 255, 0.05) 0%, transparent 70%)",
            top: "10%",
            left: "5%",
            animation: "pulse 4s ease-in-out infinite",
          },
          "&::after": {
            content: '""',
            position: "absolute",
            width: { xs: "150px", md: "200px" },
            height: { xs: "150px", md: "200px" },
            background: "radial-gradient(circle, rgba(255, 64, 129, 0.05) 0%, transparent 70%)",
            bottom: "10%",
            right: "5%",
            animation: "pulse 3s ease-in-out infinite reverse",
          },
        }}
      >
        <Box
          sx={{
            position: "absolute",
            width: "100%",
            height: "100%",
            backgroundImage: `linear-gradient(rgba(229, 231, 235, 0.3) 1px, transparent 1px),
                         linear-gradient(90deg, rgba(229, 231, 235, 0.3) 1px, transparent 1px)`,
            backgroundSize: { xs: "40px 40px", md: "50px 50px" },
            animation: "gridMove 20s linear infinite",
          }}
        />
      </Box>

      {/* Sidebar - Never unmount on mobile toggle */}
      <Sidebar mobileOpen={mobileOpen} onMobileToggle={handleDrawerToggle} />

        <AlertManager />

      {/* Main Content Wrapper */}
      <Box
        sx={{
          position: "relative",
          zIndex: 1,
          flexGrow: 1,
          display: "flex",
          flexDirection: "column",
          width: {
            xs: "100%",
            md: "calc(100% - 200px)"
          },
          transition: "margin-left 0.3s ease, width 0.3s ease",
          marginLeft: {
            xs: 0,
            md: 0
          }
        }}
      >
        <Navbar onSidebarToggle={handleDrawerToggle} />    

        <Box
          component="main"
          sx={{
            flexGrow: 1,
            p: { xs: 1.5, sm: 2, md: 1 },
            minHeight: "calc(100vh - 150px)",
            maxWidth: "100%",
            overflowY: "auto",
            overflowX: "hidden",
          }}
        >
          <Box
            sx={{
              mx: "auto",
              width: "100%",
            }}
          >
            {children}
          </Box>
        </Box>

        <Box
          component="footer"
          sx={{
            p: 2,
            borderTop: "1px solid rgba(0, 119, 255, 0.1)",
            background: "#f8faff",
            textAlign: "center",
            flexShrink: 0,
            position: "relative",
            zIndex: 1,
          }}
        >
          <Typography
            variant="caption"
            sx={{
              fontWeight: 500,
              display: "block",
              color: "text.secondary",
            }}
          >
            © {new Date().getFullYear()} ANPR Intelligence System | Synergy Telematics Pvt Ltd.
          </Typography>
        </Box>
      </Box>
    </Box>
  );
};

export default DashboardLayout;