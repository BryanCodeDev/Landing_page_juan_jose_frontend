import { useEffect, useState } from 'react';
import api from '../../services/api';

function MyClasses() {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);

    const getStatusColor = (estado) => {
        const colors = {
            pendiente: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300',
            confirmada: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300',
            finalizada: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300',
            cancelada: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300',
        };
        return colors[estado] || 'bg-gray-100 text-gray-800';
    };

    const fetchBookings = async () => {
        try {
            const response = await api.get('/bookings');
            setBookings(response.data);
        } catch (error) {
            console.error('Error fetching bookings:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchBookings();
    }, []);

    if (loading) return <div className="p-8 text-center">Cargando clases...</div>;

    return (
        <div className="max-w-7xl mx-auto px-4 py-12">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
                Mis Clases
            </h1>
            
            <div className="space-y-4">
                {bookings.map(booking => (
                    <div key={booking.id} className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow flex justify-between items-center">
                        <div>
                            <p className="font-semibold text-gray-900 dark:text-white">
                                {booking.teacher?.user?.nombre}
                            </p>
                            <p className="text-gray-600 dark:text-gray-400">
                                {booking.fecha} - {booking.hora}
                            </p>
                        </div>
                        <span className={`px-4 py-2 rounded-full text-sm font-medium ${getStatusColor(booking.estado)}`}>
                            {booking.estado}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default MyClasses;