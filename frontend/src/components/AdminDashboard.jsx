import React, { useEffect, useState } from "react";
import api from "../api";
import { Container, Box, Typography, Paper, CircularProgress, Alert, Button, Grid, Divider } from "@mui/material";
import { AdminPanelSettings, Logout, Group, Settings, Shield } from "@mui/icons-material";

function AdminDashboard() {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        fetchAdminData();
    }, []);

    const fetchAdminData = async () => {
        try {
            // Assuming endpoint /api/admin/dashboard
            const response = await api.get("/api/admin/dashboard");
            setData(response.data);
        } catch (err) {
            setError("Failed to load administrative data. Are you sure you have the right permissions?");
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = () => {
        sessionStorage.clear();
        window.location.href = "/login";
    };

    return (
        <Container maxWidth="lg">
            <Box sx={{ mt: 8, mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Box display="flex" alignItems="center">
                    <Shield sx={{ color: '#ff9800', mr: 2, fontSize: 40 }} />
                    <Typography variant="h4" fontWeight="bold" color="white">
                        Admin Control Panel
                    </Typography>
                </Box>
                <Button 
                    variant="contained" 
                    color="error" 
                    startIcon={<Logout />} 
                    onClick={handleLogout}
                    sx={{ borderRadius: 8, px: 3 }}
                >
                    Logout
                </Button>
            </Box>

            <Grid container spacing={4}>
                <Grid item xs={12} md={8}>
                    <Paper elevation={12} sx={{ p: 4, borderRadius: 4, minHeight: 400 }}>
                        <Typography variant="h5" gutterBottom fontWeight="600">
                            System Overview
                        </Typography>
                        <Divider sx={{ mb: 3 }} />

                        {loading ? (
                            <Box textAlign="center" py={10}>
                                <CircularProgress />
                                <Typography mt={2}>Accessing secure vaults...</Typography>
                            </Box>
                        ) : error ? (
                            <Alert severity="error" variant="filled">{error}</Alert>
                        ) : (
                            <Box>
                                <Typography variant="body1" paragraph>
                                    Welcome, Administrator. You have full access to the system. 
                                </Typography>
                                <Box sx={{ p: 3, bgcolor: 'grey.900', color: '#10b981', borderRadius: 2, fontFamily: 'monospace' }}>
                                    <Typography variant="subtitle2" color="warning.main" mb={1}>// Secure Payload:</Typography>
                                    <Typography component="pre" sx={{ fontSize: '0.9rem', overflow: 'auto', whiteSpace: 'pre-wrap' }}>
                                        {JSON.stringify(data, null, 2)}
                                    </Typography>
                                </Box>
                            </Box>
                        )}
                    </Paper>
                </Grid>

                <Grid item xs={12} md={4}>
                    <Box display="flex" flexDirection="column" gap={3}>
                        <Paper sx={{ p: 3, borderRadius: 3, bgcolor: 'primary.dark', color: 'white' }}>
                            <Box display="flex" alignItems="center" mb={1}>
                                <Group sx={{ mr: 1 }} />
                                <Typography variant="h6">User Management</Typography>
                            </Box>
                            <Typography variant="body2">Manage and monitor all platform users.</Typography>
                        </Paper>

                        <Paper sx={{ p: 3, borderRadius: 3, bgcolor: 'secondary.dark', color: 'white' }}>
                            <Box display="flex" alignItems="center" mb={1}>
                                <Settings sx={{ mr: 1 }} />
                                <Typography variant="h6">Settings</Typography>
                            </Box>
                            <Typography variant="body2">Configure global system parameters.</Typography>
                        </Paper>

                        <Paper sx={{ p: 3, borderRadius: 3, border: '1px dashed #ccc' }}>
                            <Box display="flex" alignItems="center" mb={1}>
                                <AdminPanelSettings color="action" sx={{ mr: 1 }} />
                                <Typography variant="h6" color="textPrimary">Security Logs</Typography>
                            </Box>
                            <Typography variant="body2" color="textSecondary">View recent security events.</Typography>
                        </Paper>
                    </Box>
                </Grid>
            </Grid>
        </Container>
    );
}

export default AdminDashboard;
