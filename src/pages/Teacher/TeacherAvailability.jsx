import { useEffect, useState } from 'react';
import Sidebar from '../../components/layout/Sidebar';
import api from '../../services/api';

const days = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];
const hours = ['08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00'];

function TeacherAvailability() {
    const [availability, setAvailability] = useState({});
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        const fetch = async () => {
            try {
                const res = await api.get('/teachers/me/availability');
                setAvailability(res.data?.slots || {});
            } catch {
                setAvailability({});
            } finally {
                setLoading(false);
            }
        };
        fetch();
    }, []);

    const toggleSlot = (day, hour) => {
        const key = `${day}-${hour}`;
        setAvailability(prev => ({
            ...prev,
            [key]: !prev[key],
        }));
    };

    const save = async () => {
        setSaving(true);
        try {
            await api.post('/teachers/me/availability', { slots: availability });
            alert('Disponibilidad guardada');
        } catch {
            alert('Error al guardar');
        } finally {
            setSaving(false);
        }
    };

    const isAvailable = (day, hour) => availability[`${day}-${hour}`] || false;

    return (
        <div className="min-h-screen bg-[#f8f9fc] flex">
            <Sidebar basePath="/teacher" />
            <main className="flex-1 ml-72 overflow-y-auto">
                <div className="max-w-5xl mx-auto px-8 py-10">
                    <div className="mb-8">
                        <div className="flex items-center gap-3 mb-2">
                            <div className="w-1.5 h-8 bg-gradient-to-b from-gold to-gold-bright rounded-full" />
                            <div>
                                <h1 className="text-3xl font-bold text-navy font-display tracking-tight">Mi Disponibilidad</h1>
                                <p className="text-navy/40 text-sm font-light mt-0.5">Configura tus horarios disponibles para recibir estudiantes</p>
                            </div>
                        </div>
                    </div>

                    {loading ? (
                        <div className="flex justify-center py-20"><div className="w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin" /></div>
                    ) : (
                        <div className="bg-white rounded-2xl shadow-sm border border-navy/5 p-6">
                            <div className="grid grid-cols-8 gap-2 mb-6">
                                <div />
                                {days.map(d => (
                                    <div key={d} className="text-center text-xs font-semibold text-navy/40 uppercase tracking-wider py-2">{d}</div>
                                ))}

                                {hours.map(hour => (
                                    <>
                                        <div className="text-xs text-navy/40 font-medium py-2 flex items-center">{hour}</div>
                                        {days.map(day => (
                                            <button
                                                key={`${day}-${hour}`}
                                                onClick={() => toggleSlot(day, hour)}
                                                className={`h-10 rounded-xl transition-all duration-200 border ${
                                                    isAvailable(day, hour)
                                                        ? 'bg-gold border-gold hover:bg-gold-bright shadow-sm shadow-gold/30'
                                                        : 'bg-navy/3 border-navy/10 hover:border-navy/20 hover:bg-navy/5'
                                                }`}
                                            />
                                        ))}
                                    </>
                                ))}
                            </div>

                            <div className="flex items-center gap-6 pt-4 border-t border-navy/5">
                                <div className="flex items-center gap-2">
                                    <div className="w-4 h-4 rounded-md bg-gold" />
                                    <span className="text-xs text-navy/50">Disponible</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <div className="w-4 h-4 rounded-md bg-navy/5 border border-navy/10" />
                                    <span className="text-xs text-navy/50">No disponible</span>
                                </div>
                                <button
                                    onClick={save}
                                    disabled={saving}
                                    className="ml-auto px-6 py-2.5 bg-navy text-white rounded-xl font-semibold hover:bg-navy-mid transition disabled:opacity-50 text-sm"
                                >
                                    {saving ? 'Guardando...' : 'Guardar Cambios'}
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}

export default TeacherAvailability;
