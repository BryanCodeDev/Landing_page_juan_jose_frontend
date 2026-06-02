import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import useAuthStore from './store/authStore';
import Layout from './components/layout/Layout';
import AuthLayout from './components/layout/AuthLayout';
import Home from './pages/Home/Home';
import Login from './pages/Login/Login';
import Register from './pages/Register/Register';
import Dashboard from './pages/Dashboard/Dashboard';
import Booking from './pages/Booking/Booking';
import Profile from './pages/Profile/Profile';
import Teachers from './pages/Teachers/Teachers';
import MyClasses from './pages/MyClasses/MyClasses';
import AdminDashboard from './pages/Admin/AdminDashboard';
import TeacherDashboard from './pages/Teacher/TeacherDashboard';

function getDashboardPath(user) {
    if (!user) return '/login';
    switch (user.rol) {
        case 'admin': return '/admin';
        case 'profesor': return '/teacher';
        default: return '/dashboard';
    }
}

function ProtectedRoute({ children, roles = [] }) {
    const { isAuthenticated, user } = useAuthStore();

    if (!isAuthenticated) {
        return <Navigate to="/login" />;
    }
    if (roles.length > 0 && !roles.includes(user?.rol)) {
        return <Navigate to={getDashboardPath(user)} />;
    }
    return children;
}

function AppRouter() {
    const { isAuthenticated, user } = useAuthStore();

    return (
        <BrowserRouter>
            <Routes>
                {/* Public routes */}
                <Route path="/" element={<Layout><Home /></Layout>} />
                <Route path="/login" element={
                    !isAuthenticated 
                        ? <AuthLayout><Login /></AuthLayout>
                        : <Navigate to={getDashboardPath(user)} />
                } />
                <Route path="/register" element={
                    !isAuthenticated 
                        ? <AuthLayout><Register /></AuthLayout>
                        : <Navigate to={getDashboardPath(user)} />
                } />

                {/* User routes */}
                <Route path="/dashboard" element={
                    <ProtectedRoute roles={['usuario', 'profesor', 'admin']}>
                        <Layout><Dashboard /></Layout>
                    </ProtectedRoute>
                } />
                <Route path="/booking" element={
                    <ProtectedRoute roles={['usuario', 'profesor', 'admin']}>
                        <Layout><Booking /></Layout>
                    </ProtectedRoute>
                } />
                <Route path="/profile" element={
                    <ProtectedRoute roles={['usuario', 'profesor', 'admin']}>
                        <Layout><Profile /></Layout>
                    </ProtectedRoute>
                } />
                <Route path="/my-classes" element={
                    <ProtectedRoute roles={['usuario', 'profesor', 'admin']}>
                        <Layout><MyClasses /></Layout>
                    </ProtectedRoute>
                } />
                <Route path="/teachers" element={
                    <ProtectedRoute roles={['usuario', 'profesor', 'admin']}>
                        <Layout><Teachers /></Layout>
                    </ProtectedRoute>
                } />

                {/* Teacher routes */}
                <Route path="/teacher" element={
                    <ProtectedRoute roles={['profesor']}>
                        <Layout><TeacherDashboard /></Layout>
                    </ProtectedRoute>
                } />

                {/* Admin routes */}
                <Route path="/admin" element={
                    <ProtectedRoute roles={['admin']}>
                        <Layout><AdminDashboard /></Layout>
                    </ProtectedRoute>
                } />

                {/* 404 */}
                <Route path="*" element={<Navigate to="/" />} />
            </Routes>
        </BrowserRouter>
    );
}

export default AppRouter;