import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import useAuthStore from './store/authStore';
import Layout from './components/layout/Layout';
import Home from './pages/Home/Home';
import Login from './pages/Login/Login';
import Register from './pages/Register/Register';
import Dashboard from './pages/Dashboard/Dashboard';
import Booking from './pages/Booking/Booking';
import Profile from './pages/Profile/Profile';
import Teachers from './pages/Teachers/Teachers';
import MyClasses from './pages/MyClasses/MyClasses';
import AdminDashboard from './pages/Admin/AdminDashboard';
import AdminUsers from './pages/Admin/AdminUsers';
import AdminUserForm from './pages/Admin/AdminUserForm';
import AdminTeachers from './pages/Admin/AdminTeachers';
import AdminTeacherForm from './pages/Admin/AdminTeacherForm';
import AdminBookings from './pages/Admin/AdminBookings';
import AdminLayout from './components/layout/AdminLayout';
import TeacherDashboard from './pages/Teacher/TeacherDashboard';
import TeacherClasses from './pages/Teacher/TeacherClasses';
import TeacherAvailability from './pages/Teacher/TeacherAvailability';
import TeacherLayout from './components/layout/TeacherLayout';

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
                        ? <Login />
                        : <Navigate to={getDashboardPath(user)} />
                } />
                <Route path="/register" element={
                    !isAuthenticated
                        ? <Register />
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

                {/* Admin routes - nested with AdminLayout */}
                <Route path="/admin" element={
                    <ProtectedRoute roles={['admin']}>
                        <AdminLayout />
                    </ProtectedRoute>
                }>
                    <Route index element={<AdminDashboard />} />
                    <Route path="users" element={<AdminUsersWrapper />} />
                    <Route path="users/new" element={<AdminUserFormWrapper />} />
                    <Route path="users/:id" element={<AdminUserFormWrapper />} />
                    <Route path="teachers" element={<AdminTeachersWrapper />} />
                    <Route path="teachers/new" element={<AdminTeacherFormWrapper />} />
                    <Route path="teachers/:id" element={<AdminTeacherFormWrapper />} />
                    <Route path="bookings" element={<AdminBookingsWrapper />} />
                </Route>

                {/* Teacher routes - nested with TeacherLayout */}
                <Route path="/teacher" element={
                    <ProtectedRoute roles={['profesor']}>
                        <TeacherLayout />
                    </ProtectedRoute>
                }>
                    <Route index element={<TeacherDashboard />} />
                    <Route path="classes" element={<TeacherClasses />} />
                    <Route path="availability" element={<TeacherAvailability />} />
                </Route>

                {/* 404 */}
                <Route path="*" element={<Navigate to="/" />} />
            </Routes>
        </BrowserRouter>
    );
}

export default AppRouter;

function AdminDashboardWrapper() { return <AdminDashboard />; }
function AdminUsersWrapper() { return <AdminUsers />; }
function AdminUserFormWrapper() { return <AdminUserForm />; }
function AdminTeachersWrapper() { return <AdminTeachers />; }
function AdminTeacherFormWrapper() { return <AdminTeacherForm />; }
function AdminBookingsWrapper() { return <AdminBookings />; }
function TeacherDashboardWrapper() { return <TeacherDashboard />; }
function TeacherClassesWrapper() { return <TeacherClasses />; }
function TeacherAvailabilityWrapper() { return <TeacherAvailability />; }
