import React from 'react';
import { AppBar, Toolbar, Typography, Button, Box, Container } from '@mui/material';
import { useNavigate } from 'react-router-dom';

const Navbar = () => {
  const navigate = useNavigate();
  const username = localStorage.getItem('username');

  const handleLogout = () => {
    localStorage.clear(); // Clears token and username
    window.location.href = '/login'; 
  };

  return (
    <AppBar position="sticky" sx={{ bgcolor: 'white', color: 'black', borderBottom: '1px solid #ddd' }} elevation={0}>
      <Container maxWidth="xll">
        <Toolbar sx={{ justifyContent: 'space-between' }}>
          <Typography variant="h5" sx={{ fontWeight: 'bold', color: '#1976d2', letterSpacing: 1 }}>
            SocialPlanet
          </Typography>
          <Box sx={{ display: 'flex', gap: 2 }}>
            {username ? (
              <>
                <Typography sx={{ alignSelf: 'center', mr: 2 }}>{username}</Typography>
                <Button variant="outlined" color="error" size="small" onClick={handleLogout}>Logout</Button>
              </>
            ) : (
              <>
                <Button onClick={() => navigate('/login')}>Login</Button>
                <Button variant="contained" onClick={() => navigate('/signup')}>Signup</Button>
              </>
            )}
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
};

export default Navbar;