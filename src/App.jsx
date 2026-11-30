import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import NavBar from './components/NavBar';
import ProtectedRoute from './components/Protected_routes';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/User/Dashboard';
import MyLoans from './pages/User/My_loans';
import ItemManagement from './pages/Admin/itemManagement';
import Reception from './pages/Admin/Reception';
import UsersManagement from './pages/Admin/Users';

const App = () => {
  const { user, isAdmin } = useAuth();
  const homePath = isAdmin ? '/admin/items' : '/inventory';

  return (
    <BrowserRouter>
      {user && <NavBar />}

      <Routes>
        <Route
          path="/login"
          element={user ? <Navigate to={homePath} replace /> : <Login />}
        />
        <Route
          path="/register"
          element={user ? <Navigate to={homePath} replace /> : <Register />}
        />

        {/* Rutas USER */}
        <Route
          path="/inventory"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/my-loans"
          element={
            <ProtectedRoute>
              <MyLoans />
            </ProtectedRoute>
          }
        />

        {/* Rutas ADMIN */}
        <Route
          path="/admin/items"
          element={
            <ProtectedRoute requiredRole="ADMIN">
              <ItemManagement />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/reception"
          element={
            <ProtectedRoute requiredRole="ADMIN">
              <Reception />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/users"
          element={
            <ProtectedRoute requiredRole="ADMIN">
              <UsersManagement />
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;