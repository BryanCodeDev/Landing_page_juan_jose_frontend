import { useEffect, useState } from 'react';
import api from '../../services/api';
import useAuthStore from '../../store/authStore';

function getStatusBadge(estado) {
    const map = {
        pendiente:  { bg: '#fef3c7', text: '#92400e', dot: '#f59e0b' },
        confirmada: { bg: '#dbeafe', text: '#1e40af', dot: '#3b82f6' },
        finalizada: { bg: '#d1fae5', text: '#065f46', dot: '#10b981' },
        cancelada:  { bg: '#fee2e2', text: '#991b1b', dot: '#ef4444' },
    };
    const s = map[estado] || { bg: '#f3f4f6', text: '#374151', dot: '#9ca3af' };
    return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold" style={{ background: s.bg, color: s.text }}>
            <span className="w-1.5 h-1.5 rounded-full" style={{ background: s.dot }} />
            {estado}
        </span>
    );
}

function TeacherDashboard() {
    const { user } = useAuthStore();
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.get('/bookings').then(r => setBookings(r.data)).catch(console.error).finally(() => setLoading(false));
    }, []);

    if (loading) return (
        <div className="min-h-screen flex items-center justify-center" style={{ background: '#f8f9fc' }}>
            <div className="w-10 h-10 border-2 border-[#c9952a] border-t-transparent rounded-full animate-spin" />
        </div>
    );

    return (
        <div className="min-h-screen" style={{ background: '#f8f9fc' }}>
            <div className="px-8 pt-10">
                <div className="flex items-center gap-3 mb-8">
                    <div className="w-1.5 h-8 bg-gradient-to-b from-[#e8a82e] to-[#c9952a] rounded-full" />
                    <div>
                        <h1 className="text-3xl font-bold text-[#0f2d56] font-display tracking-tight">Panel de Profesor</h1>
                        <p className="text-[#64748b] text-sm font-light mt-0.5">Bienvenido, {user?.nombre}</p>
                    </div>
                </div>

                <div className="bg-white rounded-2xl shadow-sm border border-[#e2e8f0] overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="border-b border-[#e2e8f0]" style={{ background: '#f8f9fc' }}>
                                    <th className="px-6 py-4 text-left text-xs font-semibold text-[#64748b] uppercase tracking-wider">Estudiante</th>
                                    <th className="px-6 py-4 text-left text-xs font-semibold text-[#64748b] uppercase tracking-wider">Fecha</th>
                                    <th className="px-6 py-4 text-left text-xs font-semibold text-[#64748b] uppercase tracking-wider">Hora</th>
                                    <th className="px-6 py-4 text-left text-xs font-semibold text-[#64748b] uppercase tracking-wider">Estado</th>
                                    <th className="px-6 py-4 text-right text-xs font-semibold text-[#64748b] uppercase tracking-wider">Acción</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#e2e8f0]">
                                {bookings.map((booking) => (
                                    <tr key={booking.id} className="hover:bg-[#f8f9fc]/80 transition-colors">
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-9 h-9 rounded-full bg-[#c9952a]/10 text-[#c9952a] flex items-center justify-center text-xs font-bold uppercase">
                                                    {booking.student?.nombre?.charAt(0)}
                                                </div>
                                                <span className="font-medium text-[#0f2d56]">{booking.student?.nombre}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-sm text-[#64748b]">{booking.fecha}</td>
                                        <td className="px-6 py-4 text-sm text-[#64748b]">{booking.hora}</td>
                                        <td className="px-6 py-4">{getStatusBadge(booking.estado)}</td>
                                        <td className="px-6 py-4 text-right">
                                            {booking.estado === 'pendiente' && (
                                                <button className="px-4 py-2 bg-[#c9952a] text-white rounded-xl text-sm font-semibold hover:bg-[#e8a82e] transition-all shadow-sm">
                                                    Confirmar
                                                </button>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                                {bookings.length === 0 && (
                                    <tr>
                                        <td colSpan={5} className="px-6 py-16 text-center text-[#94a3b8] text-sm">
                                            No tienes clases asignadas aún
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default TeacherDashboard;
