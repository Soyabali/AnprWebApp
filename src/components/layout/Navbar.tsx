/** @format */

import { useState } from "react";
import type { MouseEvent } from "react";
import {
  AppBar,
  Box,
  IconButton,
  Toolbar,
  Typography,
  Avatar,
  Menu,
  MenuItem,
  Tooltip,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import {
  Logout,
  Person,
  Menu as MenuIcon,
} from "@mui/icons-material";
import SecurityIcon from "@mui/icons-material/Security";

import synergyLogo from "../../assets/Images/Synergy-logo.png";
import { handleLogout } from "../../utils/logoutHandler";
import { useAuth } from "../context/AuthContext";
import AlertPanel from "../alerts/AlertPanel";

interface NavbarProps {
  onSidebarToggle?: () => void;
}

const Navbar = ({ onSidebarToggle }: NavbarProps) => {
  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const { user } = useAuth();


  const handleProfileOpen = (e: MouseEvent<HTMLElement>) => {
    setAnchorEl(e.currentTarget);
  };

  const handleProfileClose = () => {
    setAnchorEl(null);
  };

  const onLogoutClick = () => {
    handleLogout(navigate);
  };

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        height: 60,
        background: "#fff",
        // borderBottom: "2px solid rgba(21, 83, 216, 0.1)",
        boxShadow: 'rgba(0, 0, 0, 0.24) 0px 3px 8px'
      }}
    >
      <Toolbar sx={{ display: "flex", justifyContent: "space-between", px: 3 }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          {onSidebarToggle && (
            <IconButton
              onClick={onSidebarToggle}
              sx={{
                color: "#0077ff",
                display: { xs: "flex", md: "none" },
              }}
            >
              <MenuIcon />
            </IconButton>
          )}

          <Box
            component="img"
            src={synergyLogo}
            alt="Synergy Logo"
            sx={{
              height: { xs: 28, sm: 34, md: 40 },
              maxWidth: { xs: 140, sm: 180, md: 150 },
              width: "auto",
              objectFit: "contain",
            }}
          />
        </Box>

        {/* RIGHT: User Actions */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
              <AlertPanel />
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <Tooltip title="Profile">
              <IconButton
                onClick={handleProfileOpen}
                sx={{
                  p: 0,
                  "&:hover": { opacity: 0.9 }
                }}
              >
                <Avatar
                  sx={{
                    width: 30,
                    height: 30,
                    background: "linear-gradient(135deg, #0077ff, #00b7ff)"
                  }}
                >
                  <Person />
                </Avatar>
              </IconButton>
            </Tooltip>

            <Menu
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={handleProfileClose}
              anchorOrigin={{
                vertical: "bottom",
                horizontal: "right",
              }}
              transformOrigin={{
                vertical: "top",
                horizontal: "right",
              }}
              PaperProps={{
                sx: {
                  mt: 1,
                  minWidth: 150,
                  borderRadius: '5px',
                  boxShadow: "0 10px 40px rgba(0, 119, 255, 0.2)",
                  border: "1px solid rgba(0, 119, 255, 0.1)",
                },
              }}
            >
              <MenuItem
                sx={{
                  py: 1,
                  borderBottom: "1px solid rgba(0, 0, 0, 0.05)",
                  cursor: "default",
                  "&:hover": { background: "transparent" }
                }}
              >
                <Box>
                  <Typography
                    variant="subtitle2"
                    fontWeight={600}
                    sx={{ fontSize: "0.8rem" }}
                    color="text.primary"
                  >
                    Name:    {user?.username.toUpperCase()}
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 1,
                      mt: 1,
                      fontWeight: 600,
                      fontSize: '0.8rem'
                    }}
                  >
                    Role:
                    <SecurityIcon fontSize="small" color="primary" />
                    {user?.role.name.toUpperCase()}
                  </Typography>

                </Box>
              </MenuItem>
              <MenuItem
                sx={{ py: 1 }}
                onClick={onLogoutClick}
              >
                <Logout sx={{ mr: 1.5, fontSize: 18, color: "#ff4081" }} />
                <Typography variant="body2" fontWeight={600}>Logout</Typography>
              </MenuItem>
            </Menu>
          </Box>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;