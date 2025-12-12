import React from 'react';
import { HashRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import ForgotPassword from './pages/ForgotPassword';
import Profile from './pages/Profile';
import CattleList from './pages/cattle/CattleList';
import CattleDetail from './pages/cattle/CattleDetail';
import CattleForm from './pages/cattle/CattleForm';
import CalfList from './pages/calves/CalfList';
import CalfDetail from './pages/calves/CalfDetail';
import HealthList from './pages/health/HealthList';
import HealthForm from './pages/health/HealthForm';
import ProductionDashboard from './pages/production/ProductionDashboard';
import SalesList from './pages/sales/SalesList'; // New Import
import { useAuthStore } from './stores/authStore';

// Protected Route Wrapper
const ProtectedRoute = () => {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  
  return <Outlet />;
};

const App = () => {
  return (
    <HashRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />

        {/* Protected Routes */}
        <Route element={<ProtectedRoute />}>
           <Route path="/profile" element={<Profile />} />
           
           {/* Cattle Module */}
           <Route path="/cattle" element={<CattleList />} />
           <Route path="/cattle/new" element={<CattleForm />} />
           <Route path="/cattle/edit/:id" element={<CattleForm />} /> 
           <Route path="/cattle/:id" element={<CattleDetail />} />

           {/* Calf Module */}
           <Route path="/calves" element={<CalfList />} />
           <Route path="/calves/:id" element={<CalfDetail />} />

           {/* Health Module */}
           <Route path="/health" element={<HealthList />} />
           <Route path="/health/new" element={<HealthForm />} />
           
           {/* Production Module */}
           <Route path="/production" element={<ProductionDashboard />} />

           {/* Sales Module */}
           <Route path="/sales" element={<SalesList />} />

           <Route path="/dashboard" element={<Navigate to="/production" replace />} />
        </Route>

        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </HashRouter>
  );
};

export default App;