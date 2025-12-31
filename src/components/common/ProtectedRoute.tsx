// src/components/ProtectedRoute.tsx
/** @format */

import React from "react";
import { Navigate } from "react-router-dom";

interface ProtectedRouteProps {
    children: React.ReactNode;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
    const accessToken: string | null = localStorage.getItem("access_token");

    if (!accessToken) {
        return <Navigate to="/" replace />;
    }

    // Otherwise allow access
    return <>{children}</>;
};

export default ProtectedRoute;
