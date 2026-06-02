import { useEffect, useState } from 'react';
import api from '../../services/api';

function AdminDashboard() {
    const [stats, setStats] = useState({
        users: 0,
        teachers: 0,
        bookings: 0,
    });

    const fetchStats = async () => {
        try {
            const [usersRes, teachersRes, bookingsRes] = await Promise.all([
                api.get('/users'),
                api.get('/teachers'),
                api.get('/bookings'),
            ]);
            
            setStats({
                users: usersRes.data?.length || 0,
                teachers: teachersRes.data?.length || 0,
                bookings: bookingsRes.data?.length || 0,
            });
        } catch (error) {
            console.error('Error fetching stats:', error);
        }
    };

    useEffect(() => {
        fetchStats();
    }, []);

    return (
        <div className="max-w-7xl mx-auto px-4 py-12">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
                Panel Administrativo
            </h1>

            <div className="grid md:grid-cols-3 gap-6 mb-12">
                <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow">
                    <p className="text-gray-600 dark:text-gray-400 text-sm mb-2">Usuarios Totales</p>
                    <p className="text-3xl font-bold text-gray-900 dark:text-white">{stats.users}</p>
                </div>
                <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow">
                    <p className="text-gray-600 dark:text-gray-400 text-sm mb-2">Profesores</p>
                    <p className="text-3xl font-bold text-primary">{stats.teachers}</p>
                </div>
                <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow">
                    <p className="text-gray-600 dark:text-gray-400 text-sm mb-2">Reservas</p>
                    <p className="text-3xl font-bold text-gray-900 dark:text-white">{stats.bookings}</p>
                </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
                <a href="/admin/users" className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow hover:shadow-md transition block">
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Gestión de Usuarios</h3>
                    <p className="text-gray-600 dark:text-gray-400">Administrar usuarios de la plataforma</p>
                </a>
                <a href="/admin/bookings" className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow hover:shadow-md transition block">
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Gestión de Reservas</h3>
                    <p className="text-gray-600 dark:text-gray-400">Ver y administrar todas las clases</p>
                </a>
            </div>
        </div>
    );
}

export default AdminDashboard;