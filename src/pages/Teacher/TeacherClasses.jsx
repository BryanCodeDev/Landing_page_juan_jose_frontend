import { useEffect, useState } from 'react';
import Sidebar from '../../components/layout/Sidebar';
import api from '../../services/api';

function getStatusBadge(estado) {
    const styles = {
        pendiente: { bg: '#fef3c7', color: '#92400e', border: '#fcd34d' },
        confirmada: { bg: '#d1fae5', color: '#065f46', border: '#6ee7b7' },
        finalizada: { bg: '#dbeafe', color: '#1e40af', border: '#93c5fd' },
        cancelada: { bg: '#fee2e2', color: '#991b1b', border: '#fca5a5' },
    };
    const s = styles[estado] || { bg: '#f3f4f6', color: '#374151', border: '#d1d5db' };
    return (
        <span className="px-3 py-1.5 rounded-full text-xs font-semibold inline-flex items-center gap-1.5"
            style={{ backgroundColor: s.bg, color: s.color, border: `1px solid ${s.border}` }}>
            <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: s.color }} />
            {estado}
        </span>
    );
}

function TeacherClasses() {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetch = async () => {
            try {
                const res = await api.get('/bookings');
                setBookings(res.data);
            } catch (e) {
                console.error(e);
            } finally {
                setLoading(false);
            }
        };
        fetch();
    }, []);

    return (
        <div className="min-h-screen bg-[#f8f9fc] flex">
            <Sidebar basePath="/teacher" />
            <main className="flex-1 ml-72 overflow-y-auto">
                <div className="max-w-6xl mx-auto px-8 py-10">
                    <div className="mb-8">
                        <div className="flex items-center gap-3 mb-2">
                            <div className="w-1.5 h-8 bg-gradient-to-b from-gold to-gold-bright rounded-full" />
                            <div>
                                <h1 className="text-3xl font-bold text-navy font-display tracking-tight">Mis Clases</h1>
                                <p className="text-navy/40 text-sm font-light mt-0.5">Historial y próximas sesiones</p>
                            </div>
                        </div>
                    </div>

                    {loading ? (
                        <div className="flex justify-center py-20"><div className="w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin" /></div>
                    ) : (
                        <div className="space-y-3">
                            {bookings.map((b) => (
                                <div key={b.id} className="bg-white rounded-2xl p-5 shadow-sm border border-navy/5 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:border-gold/20 transition-all duration-200">
                                    <div className="flex items-center gap-4">
                                        <div className="w-11 h-11 rounded-full bg-gold/10 text-gold flex items-center justify-center font-bold uppercase">
                                            {b.student?.nombre?.charAt(0)}
                                        </div>
                                        <div>
                                            <p className="font-semibold text-navy">{b.student?.nombre}</p>
                                            <p className="text-sm text-navy/50">{b.fecha} — {b.hora}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        {getStatusBadge(b.estado)}
                                    </div>
                                </div>
                            ))}
                            {bookings.length === 0 && (
                                <div className="text-center py-16 text-navy/30 text-sm bg-white rounded-2xl border border-navy/5">
                                    No tienes clases asignadas aún
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}

export default TeacherClasses;
