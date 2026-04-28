import React, { useContext } from 'react';
import { AppBar, Toolbar, Typography, Button, Box } from '@mui/material';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Tractor } from 'lucide-react';

const NavBar = () => {
  const { currentUser, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <AppBar position="sticky" sx={{ background: 'rgba(255, 255, 255, 0.8)', backdropFilter: 'blur(10px)', color: '#2d3436', boxShadow: '0 4px 30px rgba(0, 0, 0, 0.1)' }}>
      <Toolbar>
        <Tractor color="#00b894" size={32} style={{ marginRight: '10px' }} />
        <Typography variant="h6" component={Link} to="/" sx={{ flexGrow: 1, textDecoration: 'none', color: 'inherit', fontWeight: 'bold' }}>
          AgriConnect
        </Typography>
        
        <Box>
          <Button color="inherit" component={Link} to="/">Home</Button>
          {currentUser ? (
            <>
              {currentUser.role === 'FARMER' && <Button color="inherit" component={Link} to="/farmer-dashboard">Dashboard</Button>}
              {currentUser.role === 'EXPERT' && <Button color="inherit" component={Link} to="/expert-dashboard">Dashboard</Button>}
              {currentUser.role === 'ADMIN' && <Button color="inherit" component={Link} to="/admin-dashboard">Admin</Button>}
              <Button color="inherit" onClick={handleLogout}>Logout ({currentUser.name})</Button>
            </>
          ) : (
            <>
              <Button color="inherit" component={Link} to="/login">Login</Button>
              <Button variant="contained" component={Link} to="/register" sx={{ bgcolor: '#00b894', '&:hover': { bgcolor: '#00cec9' }, ml: 2, borderRadius: '20px' }}>
                Join Now
              </Button>
            </>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default NavBar;
