import { useEffect, useState } from 'react';
import api from '../../services/api';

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

function MyClasses() {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.get('/bookings').then(r => setBookings(r.data)).catch(console.error).finally(() => setLoading(false));
    }, []);

    return (
        <div className="min-h-screen" style={{ background: '#f8f9fc' }}>
            <div className="px-8 pt-10">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-[#0f2d56] font-display tracking-tight">Mis Clases</h1>
                    <p className="text-[#64748b] text-sm font-light mt-1">Historial y próximas sesiones</p>
                </div>

                {loading ? (
                    <div className="flex justify-center py-20"><div className="w-8 h-8 border-2 border-[#c9952a] border-t-transparent rounded-full animate-spin" /></div>
                ) : (
                    <div className="space-y-3">
                        {bookings.map((b) => (
                            <div key={b.id} className="bg-white rounded-2xl p-5 shadow-sm border border-[#e2e8f0] flex flex-col md:flex-row md:items-center justify-between gap-4 hover:border-[#c9952a]/30 transition-all duration-200">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-full bg-[#c9952a]/10 text-[#c9952a] flex items-center justify-center font-bold uppercase">
                                        {b.teacher?.user?.nombre?.charAt(0)}
                                    </div>
                                    <div>
                                        <p className="font-semibold text-[#0f2d56]">{b.teacher?.user?.nombre}</p>
                                        <p className="text-sm text-[#64748b]">{b.fecha} — {b.hora}</p>
                                    </div>
                                </div>
                                {getStatusBadge(b.estado)}
                            </div>
                        ))}
                        {bookings.length === 0 && (
                            <div className="text-center py-16 text-[#94a3b8] text-sm bg-white rounded-2xl border border-[#e2e8f0]">
                                No tienes clases asignadas aún
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}

export default MyClasses;
