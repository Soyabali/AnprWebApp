/** @format */

import { useState } from "react";
import {
  Box,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  IconButton,
  Tooltip,
} from "@mui/material";
import { NavLink } from "react-router-dom";
import {
  Dashboard,
  LiveTv,
  Search,
  Assessment,
  Settings,
  MenuOpen,
  DataUsage,
} from "@mui/icons-material";

import DirectionsCarIcon from "@mui/icons-material/DirectionsCar";
import { useAuth } from "../context/AuthContext";


const drawerWidth = 210;
const collapsedWidth = 70;

const navItems = [
  {
    label: "Dashboard",
    path: "/dashboard",
    icon: <Dashboard />,
    permission: "dashboard:read",
  },
  {
    label: "Live Monitoring",
    path: "/live-monitoring",
    icon: <LiveTv />,
    permission: "livemontoring:read",
  },
  {
    label: "Vehicle Classification",
    path: "/vehicle-classification",
    icon: <DirectionsCarIcon />,
    permission: "vehicleclassification:read",
  },
  {
    label: "Query Records",
    path: "/query-records",
    icon: <Search />,
    permission: "queryrecords:read",
  },
  {
    label: "Reports",
    path: "/reports",
    icon: <Assessment />,
    permission: "report:read",
  },
  {
    label: "System Settings",
    path: "/system-settings",
    icon: <Settings />,
    alwaysVisible: true,
  },
];

interface SidebarProps {
  mobileOpen: boolean;
  onMobileToggle: () => void;
}

const Sidebar = ({ mobileOpen, onMobileToggle }: SidebarProps) => {
  const [collapsed, setCollapsed] = useState(false);
  const { permissions, user } = useAuth();


  const toggleSidebar = () => {
    setCollapsed(!collapsed);
  };

  const isSuperAdmin = user?.role?.name === "superadmin";

  const allowedNavItems = isSuperAdmin
    ? navItems
    : navItems.filter((item) => {
      // Always show System Settings
      if (item.alwaysVisible) return true;

      // Show only if permission exists
      return item.permission && permissions.includes(item.permission);
    });


  const drawerContent = (
    <Box sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
      {/* Sidebar Header */}
      <Box
        sx={{
          p: 2,
          display: "flex",
          alignItems: "center",
          justifyContent: collapsed ? "center" : "space-between",
          borderBottom: "1px solid rgba(0, 119, 255, 0.1)",
          // background: "linear-gradient(135deg, #0077ff10 0%, #00b7ff10 100%)",
        }}
      >
        {!collapsed && (
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <DataUsage sx={{ color: "#0077ff", fontSize: 18}} />
            <Typography
              variant="subtitle1"
              fontWeight={600}
              sx={{
                background: "linear-gradient(135deg, #0077ff 0%, #00b7ff 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                fontSize: {
                  xs: "0.75rem",
                  sm: "0.875rem",
                  md: "0.9rem",
                  lg: "0.9rem"
                },
              }}
            >
              ANPR Dashboard
            </Typography>
          </Box>
        )}

        <Tooltip title={collapsed ? "Expand Sidebar" : "Collapse Sidebar"}>
          <IconButton
            onClick={toggleSidebar}
            size="small"
            sx={{
              color: "#0077ff",
              background: "rgba(37, 116, 207, 0.1)",
              "&:hover": {
                background: "rgba(0, 119, 255, 0.2)",
              },
            }}
          >
            <MenuOpen sx={{ transform: collapsed ? "rotate(180deg)" : "none" }} />
          </IconButton>
        </Tooltip>
      </Box>

      {/* Navigation Items */}
      <List sx={{ flexGrow: 1, p: 1, }}>
        {allowedNavItems.map((item) => (
          <Box key={item.label}>
            {collapsed ? (
              // Collapsed View (Icon only with tooltip)
              <Tooltip title={item.label} placement="right">
                <ListItem disablePadding>
                  <ListItemButton
                    component={NavLink}
                    to={item.path}
                    onClick={() => {
                      // Close mobile drawer on navigation for mobile
                      if (window.innerWidth < 900) {
                        onMobileToggle();
                      }
                    }}
                    sx={{
                      minHeight: 40,
                      justifyContent: "center",
                      px: 2,
                      borderRadius: 0,
                      mb: 2,
                      "&.active": {
                        background: "linear-gradient(135deg, #0077ff 0%, #00b7ff 100%)",
                        color: "#fff",
                      },
                    }}
                  >
                    <ListItemIcon sx={{ minWidth: 0, color: "inherit" }}>
                      {item.icon}
                    </ListItemIcon>
                  </ListItemButton>
                </ListItem>
              </Tooltip>
            ) : (
              // Expanded View (Full width with text)
              <ListItem disablePadding>
                <ListItemButton
                  component={NavLink}
                  to={item.path}
                  onClick={() => {
                    // Close mobile drawer on navigation for mobile
                    if (window.innerWidth < 900) {
                      onMobileToggle();
                    }
                  }}
                  sx={{
                    minHeight: 40,
                    borderRadius: 0,
                    mb: 3,
                    "&.active": {
                      background: "linear-gradient(135deg, #0077ff 0%, #00b7ff 100%)",
                      color: "#fff",
                      boxShadow: "0 4px 12px rgba(0, 119, 255, 0.2)",
                      "& .MuiListItemIcon-root": {
                        color: "#fff",
                      },
                    },
                    "&:hover": {
                      background: "linear-gradient(135deg, #0077ff 0%, #00b7ff 100%)",
                      color: "#fff"
                    },
                  }}
                >
                  <ListItemIcon sx={{ minWidth: 30, color: "inherit" }}>
                    {item.icon}
                  </ListItemIcon>
                  <ListItemText
                    primary={item.label}
                    primaryTypographyProps={{
                      fontSize: {
                        xs: "0.75rem",
                        sm: "0.875rem",
                        md: "0.9rem",
                        lg: "0.8rem"
                      },
                      fontWeight: 600,
                    }}
                  />
                </ListItemButton>
              </ListItem>
            )}
          </Box>
        ))}
      </List>

      {/* Sidebar Footer */}
      <Box
        sx={{
          p: 2,
          borderTop: "1px solid rgba(0, 119, 255, 0.1)",
          background: "#f8faff",
        }}
      >
        {!collapsed && (
          <Typography
            variant="caption"
            sx={{
              display: "block",
              textAlign: "center",
              color: "text.secondary",
            }}
          >
            Version 2.1.0
          </Typography>
        )}
      </Box>
    </Box>
  );

  return (
    <>
      {/* Mobile Drawer */}
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={onMobileToggle}
        ModalProps={{
          keepMounted: true,
        }}
        sx={{
          display: { xs: "block", md: "none" },
          "& .MuiDrawer-paper": {
            width: drawerWidth,
            borderRight: "1px solid rgba(0, 119, 255, 0.1)",
            background: "#ffffff",
            boxShadow: "0 0 20px rgba(0, 119, 255, 0.1)",
          },
        }}
      >
        {drawerContent}
      </Drawer>

      {/* Desktop Drawer */}
      <Drawer
        variant="permanent"
        sx={{
          display: { xs: "none", md: "block" },
          width: collapsed ? collapsedWidth : drawerWidth,
          flexShrink: 0,
          "& .MuiDrawer-paper": {
            width: collapsed ? collapsedWidth : drawerWidth,
            borderRight: "1px solid rgba(0, 119, 255, 0.1)",
            background: "#ffffff",
            boxShadow: "0 0 20px rgba(0, 119, 255, 0.1)",
            transition: "width 0.3s ease",
            overflowX: "hidden",
            position: "fixed",
            height: "100vh",
            top: 0,
            left: 0,
          },
        }}
        open
      >
        {drawerContent}
      </Drawer>
    </>
  );
};

export default Sidebar;