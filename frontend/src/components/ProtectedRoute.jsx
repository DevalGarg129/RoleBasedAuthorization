import React from 'react';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children, allowedRoles }) => {
    const role = sessionStorage.getItem("role");
    const token = sessionStorage.getItem("token");

    if (!token) {
        // User not logged in
        return <Navigate to="/login" replace />;
    }

    if (allowedRoles && !allowedRoles.includes(role)) {
        // User logged in but doesn't have the right role
        // Redirect based on their actual role if they have one, otherwise to login
        if (role === 'ADMIN') return <Navigate to="/admin" replace />;
        if (role === 'USER') return <Navigate to="/user" replace />;
        return <Navigate to="/login" replace />;
    }

    return children;
};

export default ProtectedRoute;
