import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';

function Dashboard() {
    const [stats, setStats] = useState({
        totalBookings: 0,
        upcomingClasses: 0,
        completedClasses: 0,
    });

    const fetchStats = async () => {
        try {
            const response = await api.get('/bookings');
            const bookings = response.data;
            const now = new Date();
            
            const upcoming = bookings.filter(b => 
                b.estado === 'confirmada' && new Date(`${b.fecha}T${b.hora}`) > now
            ).length;
            
            const completed = bookings.filter(b => b.estado === 'finalizada').length;

            setStats({
                totalBookings: bookings.length,
                upcomingClasses: upcoming,
                completedClasses: completed,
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
                Mi Dashboard
            </h1>
            
            <div className="grid md:grid-cols-3 gap-6 mb-12">
                <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow">
                    <p className="text-gray-600 dark:text-gray-400 text-sm mb-2">Total Reservas</p>
                    <p className="text-3xl font-bold text-gray-900 dark:text-white">{stats.totalBookings}</p>
                </div>
                <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow">
                    <p className="text-gray-600 dark:text-gray-400 text-sm mb-2">Próximas Clases</p>
                    <p className="text-3xl font-bold text-primary">{stats.upcomingClasses}</p>
                </div>
                <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow">
                    <p className="text-gray-600 dark:text-gray-400 text-sm mb-2">Clases Finalizadas</p>
                    <p className="text-3xl font-bold text-gray-900 dark:text-white">{stats.completedClasses}</p>
                </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
                <Link 
                    to="/booking" 
                    className="bg-primary text-white p-8 rounded-xl hover:bg-primary-dark transition block"
                >
                    <h3 className="text-xl font-semibold mb-2">Agendar Mentoría</h3>
                    <p className="text-blue-100">Reserva una clase con uno de nuestros profesores</p>
                </Link>
                <Link 
                    to="/my-classes" 
                    className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow hover:shadow-md transition block"
                >
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Mis Clases</h3>
                    <p className="text-gray-600 dark:text-gray-400">Ver historial y próximas sesiones</p>
                </Link>
            </div>
        </div>
    );
}

export default Dashboard;