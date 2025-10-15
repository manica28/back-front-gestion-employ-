import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import DashboardSuperAdmin from './pages/DashboardSuperAdmin';
import DashboardAdmin from './pages/DashboardAdmin';
import DashboardCaissier from './pages/DashboardCaissier';
function App() {
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(null);
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        // Check for stored auth data on app load
        const storedToken = localStorage.getItem('token');
        const storedUser = localStorage.getItem('user');
        if (storedToken && storedUser) {
            try {
                setToken(storedToken);
                setUser(JSON.parse(storedUser));
            }
            catch (error) {
                // Invalid stored data, clear it
                localStorage.removeItem('token');
                localStorage.removeItem('user');
            }
        }
        setLoading(false);
    }, []);
    const handleLogin = (userData, authToken) => {
        setUser(userData);
        setToken(authToken);
        localStorage.setItem('token', authToken);
        localStorage.setItem('user', JSON.stringify(userData));
    };
    const handleLogout = () => {
        setUser(null);
        setToken(null);
        localStorage.removeItem('token');
        localStorage.removeItem('user');
    };
    const getDashboardComponent = () => {
        if (!user)
            return null;
        switch (user.role) {
            case 'SUPER_ADMIN':
                return _jsx(DashboardSuperAdmin, { user: user, token: token, onLogout: handleLogout });
            case 'ADMIN':
                return _jsx(DashboardAdmin, { user: user, token: token, onLogout: handleLogout });
            case 'CAISSIER':
                return _jsx(DashboardCaissier, { user: user, token: token, onLogout: handleLogout });
            default:
                return _jsx(Navigate, { to: "/login", replace: true });
        }
    };
    if (loading) {
        return (_jsx("div", { className: "min-h-screen bg-gray-100 flex items-center justify-center", children: _jsx("div", { className: "animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500" }) }));
    }
    return (_jsx(Router, { children: _jsx("div", { className: "App", children: _jsxs(Routes, { children: [_jsx(Route, { path: "/login", element: user ? _jsx(Navigate, { to: "/", replace: true }) : _jsx(Login, { onLogin: handleLogin }) }), _jsx(Route, { path: "/", element: user ? getDashboardComponent() : _jsx(Navigate, { to: "/login", replace: true }) }), _jsx(Route, { path: "*", element: _jsx(Navigate, { to: user ? "/" : "/login", replace: true }) })] }) }) }));
}
export default App;
//# sourceMappingURL=App.js.map