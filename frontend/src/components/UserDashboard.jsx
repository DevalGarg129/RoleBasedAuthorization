import React, { useEffect, useState } from "react";
import api from "../api";
import { Container, Box, Typography, Paper, CircularProgress, Alert, Button } from "@mui/material";
import { PersonOutline, Logout } from "@mui/icons-material";

function UserDashboard() {
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        fetchProfile();
    }, []);

    const fetchProfile = async () => {
        try {
            // Assuming endpoint /api/user/profile
            const response = await api.get("/api/user/profile");
            setProfile(response.data);
        } catch (err) {
            setError("Failed to load profile data.");
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = () => {
        sessionStorage.clear();
        window.location.href = "/login";
    };

    return (
        <Container maxWidth="md">
            <Box sx={{ mt: 8, mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Typography variant="h4" fontWeight="bold" color="white">
                    User Dashboard
                </Typography>
                <Button 
                    variant="outlined" 
                    color="inherit" 
                    startIcon={<Logout />} 
                    onClick={handleLogout}
                    sx={{ color: 'white', borderColor: 'rgba(255,255,255,0.5)' }}
                >
                    Logout
                </Button>
            </Box>

            <Paper elevation={6} sx={{ p: 4, borderRadius: 4, background: 'rgba(255, 255, 255, 0.9)' }}>
                {loading ? (
                    <Box textAlign="center" py={4}>
                        <CircularProgress />
                        <Typography mt={2}>Loading your profile...</Typography>
                    </Box>
                ) : error ? (
                    <Alert severity="error">{error}</Alert>
                ) : (
                    <Box>
                        <Box display="flex" alignItems="center" mb={3}>
                            <PersonOutline color="primary" sx={{ fontSize: 40, mr: 2 }} />
                            <Box>
                                <Typography variant="h6">Welcome Back!</Typography>
                                <Typography color="textSecondary">Authenticated as: {sessionStorage.getItem("role")}</Typography>
                            </Box>
                        </Box>
                        <Typography variant="body1" paragraph>
                            This is your private user profile. You can see this because you have the <b>USER</b> role.
                        </Typography>
                        <Box sx={{ p: 2, bgcolor: 'grey.100', borderRadius: 2 }}>
                            <Typography variant="subtitle2" color="primary">Server Response Data:</Typography>
                            <Typography component="pre" sx={{ fontSize: '0.9rem', overflow: 'auto' }}>
                                {JSON.stringify(profile, null, 2)}
                            </Typography>
                        </Box>
                    </Box>
                )}
            </Paper>
        </Container>
    );
}

export default UserDashboard;
