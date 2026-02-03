import React, { useState } from 'react';
import { Container, Paper, TextField, Button, Typography, Box, Link } from '@mui/material';
import { useNavigate } from 'react-router-dom';

const BACKEND_URL = process.env.REACT_APP_API_URL;

const Signup = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ username: '', email: '', password: '' });
  const [loading, setLoading] = useState(false); // To handle button state

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Connecting to your backend route
      const response = await fetch(`${BACKEND_URL}/api/auth/signup`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        alert("Account created successfully!");
        navigate('/login'); // Move to login screen
      } else {
        alert(data.message || "Signup failed. Try again.");
      }
    } catch (err) {
      console.error("Connection Error:", err);
      alert("Cannot connect to server. Check if your Backend is running.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="xs">
      <Paper elevation={3} className="auth-card" sx={{ p: 4, mt: 8, borderRadius: 2 }}>
        <Typography variant="h5" align="center" sx={{ fontWeight: 'bold', mb: 3 }}>
          Create Account
        </Typography>
        <Box component="form" onSubmit={handleSubmit}>
          <TextField 
            fullWidth label="Username" margin="normal" required 
            value={formData.username}
            onChange={(e) => setFormData({...formData, username: e.target.value})}
          />
          <TextField 
            fullWidth label="Email" type="email" margin="normal" required 
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
          />
          <TextField 
            fullWidth label="Password" type="password" margin="normal" required 
            value={formData.password}
            onChange={(e) => setFormData({...formData, password: e.target.value})}
          />
          <Button 
            fullWidth 
            variant="contained" 
            type="submit" 
            disabled={loading}
            sx={{ mt: 3, py: 1.5 }}
          >
            {loading ? "Registering..." : "Sign Up"}
          </Button>
          <Typography variant="body2" align="center" sx={{ mt: 2 }}>
            Already have an account? <Link sx={{ cursor: 'pointer' }} onClick={() => navigate('/login')}>Login</Link>
          </Typography>
        </Box>
      </Paper>
    </Container>
  );
};

export default Signup;