/** @format */

import { useState, useEffect } from "react";
import type { ChangeEvent, FormEvent } from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  IconButton,
  InputAdornment,
  TextField,
  Typography,
  Grid,
  Fade,
  Zoom,
  LinearProgress,
} from "@mui/material";
import {
  Visibility,
  VisibilityOff,
  Fingerprint,
  Security,
  DataUsage,
} from "@mui/icons-material";
import LockOpenIcon from "@mui/icons-material/LockOpen";

import { useNavigate } from "react-router-dom";
import Toast from "../../components/common/Toast";
import { useAuth } from "../../components/context/AuthContext";

// Import your assets
import loginImage from "../../assets/Images/ll.png";
import companyLogo from "../../assets/Images/Synergy-logo.png";
import gif from '../../assets/Images/CCTV Camera.gif'
import { postApi } from "../../Repository/Api";
import endPoints from "../../Repository/apiConfig";
import { saveAuthTokens } from "../../utils/authStorage";

interface LoginFormData {
  username: string;
  password: string;
}

const LoginPage = () => {
  const navigate = useNavigate();
  const { refreshProfile } = useAuth();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const [toastOpen, setToastOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [toastType, setToastType] = useState<"success" | "error">("success");

  const showToast = (message: string, type: "success" | "error") => {
    setToastMessage(message);
    setToastType(type);
    setToastOpen(true);
  };

  /* ---------------- Form State ---------------- */
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<LoginFormData>({
    username: "",
    password: "",
  });

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const { username, password } = formData;

    if (!username || !password) {
      showToast("Fill all the fields", "error");
      return;
    }

    await postApi<{
      access: string;
      refresh: string;
      token_type: string;
    }>(endPoints.loginAdmin, formData, {
      setLoading,
      useAuth: false,
      successMsg: "Logged in successfully!",
      errorMsg: "Failed to login!",
      additionalFunctions: [
        async (data) => {
          saveAuthTokens({
            access: data.access,
            refresh: data.refresh,
            features: [],
          });
          await refreshProfile();
          navigate("/dashboard");
        },
      ],
    });
  };




  return (
    <>
      {/* Enhanced Toast */}
      <Toast
        open={toastOpen}
        message={toastMessage}
        severity={toastType}
        onClose={() => setToastOpen(false)}
      />

      {/* AI Background Elements - Light theme only */}
      <Box
        sx={{
          position: "fixed",
          width: "100%",
          height: "100%",
          background: "linear-gradient(135deg, #f8faff 0%, #e3f2fd 100%)",
          overflow: "hidden",
          "&::before": {
            content: '""',
            position: "absolute",
            width: "300px",
            height: "300px",
            background: "radial-gradient(circle, rgba(0, 119, 255, 0.1) 0%, transparent 70%)",
            top: "10%",
            left: "10%",
            animation: "pulse 4s ease-in-out infinite",
          },
          "&::after": {
            content: '""',
            position: "absolute",
            width: "200px",
            height: "200px",
            background: "radial-gradient(circle, rgba(255, 64, 129, 0.1) 0%, transparent 70%)",
            bottom: "10%",
            right: "10%",
            animation: "pulse 3s ease-in-out infinite reverse",
          },
        }}
      >
        {/* Animated Grid Lines */}
        <Box
          sx={{
            position: "absolute",
            width: "100%",
            height: "100%",
            backgroundImage: `linear-gradient(rgba(0, 119, 255, 0.05) 1px, transparent 1px),
                             linear-gradient(90deg, rgba(0, 119, 255, 0.05) 1px, transparent 1px)`,
            backgroundSize: "50px 50px",
            animation: "gridMove 20s linear infinite",
          }}
        />
      </Box>

      <Fade in={mounted} timeout={1000}>
        <Box
          sx={{
            minHeight: "100vh",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            position: "relative",
            zIndex: 1,
            p: 2,
          }}
        >
          <Zoom in={mounted} timeout={800} style={{ transitionDelay: "300ms" }}>
            <Card
              sx={{
                width: { xs: "100%", md: 1000 },
                maxWidth: "90vw",
                maxHeight: "80vh",
                borderRadius: '5px',
                overflow: "hidden",
                background: "rgba(255, 255, 255, 0.9)",
                backdropFilter: "blur(20px)",
                border: "1px solid",
                borderColor: "rgba(0, 119, 255, 0.2)",
                boxShadow: `0 20px 60px rgba(0, 119, 255, 0.1),
                           inset 0 1px 0 rgba(255, 255, 255, 0.2)`,
                position: "relative",
                "&::before": {
                  content: '""',
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0,
                  height: "4px",
                  background: "linear-gradient(90deg, #0077ff, #00b7ff)",
                },
              }}
            >
              <Grid container>
                {/* LEFT SIDE - Login Form */}
                <Grid size={{ xs: 12, md: 6 }}>
                  <CardContent sx={{ p: 4 }}>
                    {/* Header with AI Badge */}
                    <Box sx={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      mb: 3,
                    }}>
                      <Box
                        component="img"
                        src={companyLogo}
                        alt="Company Logo"
                        sx={{
                          height: {
                            xs: 30,  
                            sm: 40,  
                            md: 30,  
                            lg: 40, 
                          },
                        }}

                      />
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          gap: 1,
                          px: 2,
                          py: 0.5,
                          borderRadius: 20,
                          background: "rgba(0, 119, 255, 0.1)",
                          border: "1px solid rgba(0, 119, 255, 0.3)",
                        }}
                      >
                        <DataUsage sx={{
                          fontSize: 16,
                          color: "#0077ff"
                        }} />
                        <Typography
                          variant="caption"
                          fontWeight={600}
                          sx={{
                            color: "#0077ff",
                            letterSpacing: "0.5px"
                          }}
                        >
                          AI POWERED
                        </Typography>
                      </Box>
                    </Box>
                    <Box sx={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "3px",
                      mb: 0.5,
                      ml: {
                        xs: '0px',   // small screens
                        sm: '25px',   // tablets
                        md: '25px',   // laptops
                        lg: '25px',   // large screens
                      }
                    }}>
                      <Box >
                        <Typography
                          variant="h5"
                          fontWeight={700}
                          sx={{
                            background: "linear-gradient(135deg, #0077ff 30%, #00b7ff 90%)",
                            WebkitBackgroundClip: "text",
                            WebkitTextFillColor: "transparent",
                            fontSize: {
                              xs: '15px',   // small screens
                              sm: '25px',   // tablets
                              md: '25px',   // laptops
                              lg: '25px',   // large screens
                            }
                          }}
                        >
                          ANPR INTELLIGENCE SYSTEM
                        </Typography>
                      </Box>

                      <Box
                        component="img"
                        src={gif}
                        alt="gif"
                        sx={{
                          height: 40,
                        }}
                      />
                    </Box>

                    <Typography
                      variant="body2"
                      align="center"
                      sx={{
                        mb: 4,
                        color: "text.secondary",
                        letterSpacing: "0.5px",
                        fontSize: {
                          xs: '10px',   // small screens
                          sm: '15px',   // tablets
                          md: '15px',   // laptops
                          lg: '15px',   // large screens
                        }
                      }}
                    >
                      Advanced License Plate Recognition Dashboard
                    </Typography>

                    {/* AI Processing Indicator */}
                    {loading && (
                      <Box sx={{ mb: 3 }}>
                        <LinearProgress
                          sx={{
                            height: 6,
                            borderRadius: 3,
                            background: "rgba(0, 0, 0, 0.1)",
                            "& .MuiLinearProgress-bar": {
                              background: "linear-gradient(90deg, #0077ff, #00b7ff)",
                            },
                          }}
                        />
                        <Typography
                          variant="caption"
                          sx={{
                            display: "block",
                            textAlign: "center",
                            mt: 1,
                            color: "#0077ff",
                            animation: "pulse 1.5s ease-in-out infinite",
                          }}
                        >
                          AI Authentication in progress...
                        </Typography>
                      </Box>
                    )}

                    <Box component="form" onSubmit={handleSubmit}>
                      <TextField
                        fullWidth
                        label={
                          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                            <Fingerprint sx={{
                              fontSize: 18,
                              color: "#0077ff"
                            }} />
                            <span>Username</span>
                          </Box>
                        }
                        name="username"
                        value={formData.username}
                        onChange={handleChange}
                        margin="normal"
                        disabled={loading}
                      />

                      <TextField
                        fullWidth
                        label={
                          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                            <Security sx={{
                              fontSize: 18,
                              color: "#0077ff"
                            }} />
                            <span>Security Key</span>
                          </Box>
                        }
                        name="password"
                        type={showPassword ? "text" : "password"}
                        value={formData.password}
                        onChange={handleChange}
                        margin="normal"
                        disabled={loading}
                        InputProps={{
                          endAdornment: (
                            <InputAdornment position="end">
                              <IconButton
                                onClick={() => setShowPassword(!showPassword)}
                                sx={{
                                  color: "text.secondary",
                                  "&:hover": {
                                    color: "#0077ff",
                                  },
                                }}
                              >
                                {showPassword ? <VisibilityOff /> : <Visibility />}
                              </IconButton>
                            </InputAdornment>
                          ),
                        }}
                      />

                      <Button
                        type="submit"
                        fullWidth
                        variant="contained"
                        disabled={loading}
                        startIcon={
                          loading ? (
                            <Box
                              sx={{
                                width: 16,
                                height: 16,
                                borderRadius: "50%",
                                border: "2px solid",
                                borderColor: "transparent",
                                borderTopColor: loading ? "#fff" : "transparent",
                                animation: "spin 1s linear infinite",
                              }}
                            />
                          ) : (
                            <LockOpenIcon />
                          )
                        }
                        sx={{
                          mt: 3,
                          py: 1.5,
                          fontSize: "1rem",
                          fontWeight: 600,
                          letterSpacing: "0.5px",
                          background: loading
                            ? "rgba(0, 119, 255, 0.3)"
                            : "linear-gradient(135deg, #0077ff 0%, #00b7ff 100%)",
                          color: loading ? "text.secondary" : "#fff",
                          "&:hover:not(:disabled)": {
                            transform: "translateY(-2px)",
                            boxShadow: "0 10px 30px rgba(0, 119, 255, 0.4)",
                          },
                          "&:disabled": {
                            background: "rgba(0, 119, 255, 0.1)",
                          },
                        }}
                      >
                        {loading ? "Initializing AI System..." : "Access Dashboard"}
                      </Button>

                      {/* Security Features */}
                      <Box sx={{
                        mt: 3,
                        pt: 2,
                        borderTop: "1px solid rgba(0, 0, 0, 0.1)"
                      }}>
                        <Typography
                          variant="caption"
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            gap: 1,
                            color: "text.secondary",
                          }}
                        >
                          <Security sx={{ fontSize: 14 }} />
                          Encrypted with Advanced AI Security Protocols
                        </Typography>
                      </Box>
                    </Box>
                  </CardContent>
                </Grid>

                {/* RIGHT SIDE - Visual Section */}
                <Grid
                  size={{ xs: 12, md: 6 }}
                  sx={{
                    display: { xs: "none", md: "flex" },
                    position: "relative",
                    overflow: "hidden",
                    background: "linear-gradient(135deg, #e3f2fd 0%, #bbdefb 100%)",
                  }}
                >
                  {/* Animated Overlay */}
                  <Box
                    sx={{
                      position: "absolute",
                      top: 0,
                      left: 0,
                      right: 0,
                      bottom: 0,
                      background: "linear-gradient(45deg, rgba(0, 119, 255, 0.05), rgba(255, 64, 129, 0.05))",
                      zIndex: 1,
                    }}
                  />

                  {/* Main Image */}
                  <Box
                    component="img"
                    src={loginImage}
                    alt="AI Visualization"
                    sx={{
                      width: "100%",
                      height: "100%",
                      objectFit: "fill",
                      objectPosition: "center",
                      position: "relative",
                      zIndex: 2,
                      filter: "brightness(1) contrast(1)",
                    }}
                  />
                </Grid>
              </Grid>
            </Card>
          </Zoom>
        </Box>
      </Fade>
    </>
  );
};

export default LoginPage;