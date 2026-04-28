import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import NavBar from './components/NavBar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import FarmerDashboard from './pages/FarmerDashboard';
import ExpertDashboard from './pages/ExpertDashboard';
import { AuthProvider, AuthContext } from './context/AuthContext';
import { useContext } from 'react';
import { ThemeProvider, createTheme } from '@mui/material';

const ProtectedRoute = ({ children, roleRequired }) => {
  const { currentUser } = useContext(AuthContext);
  
  if (!currentUser) return <Navigate to="/login" />;
  if (roleRequired && currentUser.role !== roleRequired) return <Navigate to="/" />;
  
  return children;
};

const theme = createTheme({
  palette: {
    primary: { main: '#00b894' },
    secondary: { main: '#0984e3' },
  },
  typography: {
    fontFamily: '"Outfit", "Inter", sans-serif',
  }
});

import Users from './pages/Users';

const AppRoutes = () => {
  return (
    <Router>
      <NavBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/users" element={<Users />} />
        <Route path="/farmer-dashboard" element={<ProtectedRoute roleRequired="FARMER"><FarmerDashboard /></ProtectedRoute>} />
        <Route path="/expert-dashboard" element={<ProtectedRoute roleRequired="EXPERT"><ExpertDashboard /></ProtectedRoute>} />
        <Route path="/admin-dashboard" element={<ProtectedRoute roleRequired="ADMIN"><div style={{padding:'20px'}}>Admin Panel Coming Soon</div></ProtectedRoute>} />
      </Routes>
    </Router>
  );
};

function App() {
  return (
    <ThemeProvider theme={theme}>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
