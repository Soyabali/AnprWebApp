// src/components/ProtectedRoute.tsx
/** @format */

import React from "react";
import { Navigate } from "react-router-dom";
import { AuthProvider } from "../context/AuthContext";

interface ProtectedRouteProps {
    children: React.ReactNode;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
    const accessToken: string | null = localStorage.getItem("access_token");

    if (!accessToken) {
        return <Navigate to="/" replace />;
    }

    // Wrap with AuthProvider only for authenticated routes
    return (
        <AuthProvider>
            {children}
        </AuthProvider>
    );
};

export default ProtectedRoute;
