import React, { useState } from 'react';
import { Container, Paper, TextField, Button, Typography, Box, Link } from '@mui/material';
import { useNavigate } from 'react-router-dom';

const BACKEND_URL = process.env.REACT_APP_API_URL;  

const Login = () => {
  const navigate = useNavigate();
  
  // 1. State to hold user input
  const [credentials, setCredentials] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setCredentials({ ...credentials, [e.target.name]: e.target.value });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // 2. Call your backend login route
      const response = await fetch(`${BACKEND_URL}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(credentials),
      });

      const data = await response.json();

      if (response.ok) {
        // 3. Save the token and username to local storage
        localStorage.setItem('token', data.token);
        localStorage.setItem('username', data.username);
        
        alert("Login Successful!");
        navigate('/'); // Redirect to the Feed
      } else {
        alert(data || "Invalid credentials");
      }
    } catch (err) {
      console.error("Login Error:", err);
      alert("Server is not responding. Is the Backend running?");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="xs">
      <Paper elevation={3} className="auth-card" sx={{ p: 4, mt: 10, borderRadius: 2 }}>
        <Typography variant="h5" align="center" sx={{ fontWeight: 'bold', mb: 3 }}>
          Login
        </Typography>
        <Box component="form" onSubmit={handleLogin}>
          <TextField 
            fullWidth 
            label="Email" 
            name="email" 
            margin="normal" 
            required 
            onChange={handleChange}
          />
          <TextField 
            fullWidth 
            label="Password" 
            name="password" 
            type="password" 
            margin="normal" 
            required 
            onChange={handleChange}
          />
          <Button 
            fullWidth 
            variant="contained" 
            type="submit" 
            disabled={loading}
            sx={{ mt: 3, py: 1.5 }}
          >
            {loading ? "Verifying..." : "Login"}
          </Button>
          <Typography variant="body2" align="center" sx={{ mt: 2 }}>
            New here? <Link sx={{ cursor: 'pointer' }} onClick={() => navigate('/signup')}>Create Account</Link>
          </Typography>
        </Box>
      </Paper>
    </Container>
  );
};

export default Login;