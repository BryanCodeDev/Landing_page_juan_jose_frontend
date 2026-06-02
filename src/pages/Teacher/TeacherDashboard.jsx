import { useEffect, useState } from 'react';
import api from '../../services/api';
import useAuthStore from '../../store/authStore';

function TeacherDashboard() {
    const { user } = useAuthStore();
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);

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

    const updateBookingStatus = async (bookingId, estado) => {
        try {
            await api.put(`/bookings/${bookingId}`, { estado });
            fetchBookings();
        } catch (error) {
            alert(error.response?.data?.message || 'Error al actualizar reserva');
        }
    };

    useEffect(() => {
        fetchBookings();
    }, []);

    if (loading) return <div className="p-8 text-center">Cargando...</div>;

    return (
        <div className="max-w-7xl mx-auto px-4 py-12">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                Panel de Profesor
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mb-8">
                Bienvenido, {user?.nombre}
            </p>

            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow">
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
                    Clases Asignadas
                </h2>
                <div className="space-y-4">
                    {bookings.map(booking => (
                        <div key={booking.id} className="flex justify-between items-center p-4 border-b border-gray-200 dark:border-gray-700">
                            <div>
                                <p className="font-medium text-gray-900 dark:text-white">{booking.student?.nombre}</p>
                                <p className="text-sm text-gray-600">{booking.fecha} - {booking.hora}</p>
                            </div>
                            <div className="flex items-center">
                                <span className={`px-3 py-1 text-xs rounded-full font-medium ${booking.estado === 'confirmada' ? 'bg-green-100 text-green-800' : booking.estado === 'pendiente' ? 'bg-yellow-100 text-yellow-800' : 'bg-gray-100 text-gray-800'}`}>
                                    {booking.estado}
                                </span>
                                {booking.estado === 'pendiente' && (
                                    <button 
                                        onClick={() => updateBookingStatus(booking.id, 'confirmada')}
                                        className="ml-4 text-primary hover:underline text-sm font-medium"
                                    >
                                        Confirmar
                                    </button>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default TeacherDashboard;