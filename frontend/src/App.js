import React, { useState, useEffect, createContext, useContext, useRef } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Portfolio from './pages/Portfolio';
import AdminLogin from './pages/Admin/AdminLogin';
import AdminDashboard from './pages/Admin/AdminDashboard';
import Cursor from './components/Cursor';
import Loader from './components/Loader';

// ── Auth Context ───────────────────────────────────────────────────────────────
export const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);

function ProtectedRoute({ children }) {
  const { token } = useAuth();
  return token ? children : <Navigate to="/admin/login" replace />;
}

export default function App() {
  const [loading, setLoading] = useState(true);
  const [token, setToken] = useState(() => localStorage.getItem('az_admin_token'));

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 2400);
    return () => clearTimeout(t);
  }, []);

  const login = (tk) => { localStorage.setItem('az_admin_token', tk); setToken(tk); };
  const logout = () => { localStorage.removeItem('az_admin_token'); setToken(null); };

  if (loading) return <Loader />;

  return (
    <AuthContext.Provider value={{ token, login, logout }}>
      <Cursor />
      <Routes>
        <Route path="/*" element={<Portfolio />} />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/*" element={<ProtectedRoute><AdminDashboard /></ProtectedRoute>} />
      </Routes>
    </AuthContext.Provider>
  );
}
