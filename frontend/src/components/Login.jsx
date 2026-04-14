import React, { useState } from "react";
import api from "../api";
import { Container, Box, Typography, TextField, Button, Paper, Alert, CircularProgress } from "@mui/material";
import { LockOutlined } from "@mui/icons-material";

function Login() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            // Assuming backend endpoint is /login
            const response = await api.post("/login", { username, password });
            
            // Assuming backend returns { token: "...", role: "ADMIN" | "USER" }
            const { token, role } = response.data;
            
            sessionStorage.setItem("token", token);
            sessionStorage.setItem("role", role);

            // Redirect based on role
            if (role === "ADMIN") {
                window.location.href = "/admin";
            } else {
                window.location.href = "/user";
            }
        } catch (err) {
            setError(err.response?.data?.message || "Invalid credentials. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <Container maxWidth="xs">
            <Box sx={{ 
                minHeight: '100vh', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center' 
            }}>
                <Paper elevation={10} sx={{ 
                    padding: 4, 
                    display: 'flex', 
                    flexDirection: 'column', 
                    alignItems: 'center',
                    borderRadius: 3,
                    background: 'rgba(255, 255, 255, 0.9)',
                    backdropFilter: 'blur(10px)'
                }}>
                    <Box sx={{ 
                        m: 1, 
                        bgcolor: 'primary.main', 
                        color: 'white', 
                        p: 1.5, 
                        borderRadius: '50%',
                        display: 'flex'
                    }}>
                        <LockOutlined />
                    </Box>
                    <Typography component="h1" variant="h5" fontWeight="700" color="primary">
                        Sign In
                    </Typography>
                    
                    {error && (
                        <Alert severity="error" sx={{ width: '100%', mt: 2, borderRadius: 2 }}>
                            {error}
                        </Alert>
                    )}

                    <Box component="form" onSubmit={handleLogin} sx={{ mt: 1, width: '100%' }}>
                        <TextField
                            margin="normal"
                            required
                            fullWidth
                            label="Username"
                            name="username"
                            autoComplete="username"
                            autoFocus
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                        />
                        <TextField
                            margin="normal"
                            required
                            fullWidth
                            name="password"
                            label="Password"
                            type="password"
                            autoComplete="current-password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                        <Button
                            type="submit"
                            fullWidth
                            variant="contained"
                            size="large"
                            disabled={loading}
                            sx={{ 
                                mt: 3, 
                                mb: 2, 
                                py: 1.5, 
                                borderRadius: 10,
                                textTransform: 'none',
                                fontSize: '1.1rem',
                                fontWeight: 'bold'
                            }}
                        >
                            {loading ? <CircularProgress size={24} color="inherit" /> : "Login"}
                        </Button>
                    </Box>
                </Paper>
            </Box>
        </Container>
    );
}

export default Login;
