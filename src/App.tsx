/** @format */
import React, { Suspense, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Box, CircularProgress, Typography } from "@mui/material";

import allRoutes from "./Routes/Route";
import { ScrollToTop } from "./utils/utils";
import ProtectedRoute from "./components/common/ProtectedRoute";
import { registerToast } from "./components/common/toastService";
import Toast from "./components/common/Toast";
import { AlertProvider } from "./components/context/AlertContext";
import { AuthProvider } from "./components/context/AuthContext";
import AlertTesterButton from "./components/alerts/AlertTesterButton";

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

const App: React.FC = () => {
  const publicRoutes: string[] = ["/", "/login"]; // Add your public routes
  const [toastOpen, setToastOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [toastType, setToastType] =
    useState<"success" | "error" | "warning" | "info">("info");

  registerToast((message, severity = "info") => {
    setToastMessage(message);
    setToastType(severity);
    setToastOpen(true);
  });

  return (
    <BrowserRouter>
      <ScrollToTop />
      <Toast
        open={toastOpen}
        message={toastMessage}
        severity={toastType}
        onClose={() => setToastOpen(false)}
      />

      <AuthProvider>
        <AlertProvider>
          <AlertTesterButton />
          <Suspense fallback={<Loader />}>
            <Routes>
            {allRoutes.map((routeConfig, index) => {
              const isPublic = publicRoutes.includes(routeConfig.route);

              return (
                <Route
                  key={`route-${index}`}
                  path={routeConfig.route}
                  element={
                    isPublic ? (
                      <routeConfig.component />
                    ) : (
                      <ProtectedRoute>
                        <routeConfig.component />
                      </ProtectedRoute>
                    )
                  }
                />
              );
            })}
            </Routes>
          </Suspense>
        </AlertProvider>
      </AuthProvider>
    </BrowserRouter>
  );
};

export default App;