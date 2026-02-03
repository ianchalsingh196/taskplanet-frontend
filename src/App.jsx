import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Feed from './pages/Feed';
import Login from './pages/Login';
import Signup from './pages/Signup';
import { Box, CssBaseline } from '@mui/material';
import './App.css'; // Add this line!

function App() {
  return (
    <Router>
      <CssBaseline /> 
      <div className="App">
        {/* <Navbar /> */}
        <Box sx={{ minHeight: '100vh', bgcolor: '#f5f5f5', pb: 4 }}>
          <Routes>
            <Route path="/" element={<Feed />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
          </Routes>
        </Box>
      </div>
    </Router>
  );
}

export default App;