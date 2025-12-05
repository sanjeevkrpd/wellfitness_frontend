import React from 'react';
import { Routes, Route } from 'react-router-dom';
import PrivateRoute from './PrivateRoute';

// Layouts
import MainLayout from '../layouts/MainLayout';

// Pages
import Home from '../pages/Home';
import Login from '../pages/auth/Login';
import Register from '../pages/auth/Register';
import Dashboard from '../pages/Dashboard';
import Consultations from '../pages/Consultations';
import Content from '../pages/Content';
import ContentDetail from '../pages/ContentDetail';
import Profile from '../pages/Profile';
import Goals from '../pages/Goals';

const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/content" element={<Content />} />
      <Route path="/content/:id" element={<ContentDetail />} />

      {/* Protected Routes */}
      <Route path="/dashboard" element={
        <PrivateRoute>
          <Dashboard />
        </PrivateRoute>
      } />
      <Route path="/consultations" element={
        <PrivateRoute>
          <Consultations />
        </PrivateRoute>
      } />
      <Route path="/goals" element={
        <PrivateRoute>
          <Goals />
        </PrivateRoute>
      } />
      <Route path="/profile" element={
        <PrivateRoute>
          <Profile />
        </PrivateRoute>
      } />
    </Routes>
  );
};

export default AppRoutes;