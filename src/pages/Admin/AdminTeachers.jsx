import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../../services/api';

function AdminTeachers() {
    const [teachers, setTeachers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetch = async () => {
            try {
                const res = await api.get('/teachers');
                setTeachers(res.data);
            } catch (e) {
                console.error(e);
            } finally {
                setLoading(false);
            }
        };
        fetch();
    }, []);

    const handleDelete = async (id) => {
        if (!window.confirm('¿Eliminar este profesor?')) return;
        try {
            await api.delete(`/teachers/${id}`);
            alert('Profesor eliminado');
            setTeachers(teachers.filter(t => t.id !== id));
        } catch (e) {
            alert(e.response?.data?.message || 'Error al eliminar');
        }
    };

    return (
        <div className="min-h-screen" style={{ background: '#f8f9fc' }}>
            <div className="px-8 pt-10">
                <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-3">
                        <div className="w-1.5 h-8 bg-gradient-to-b from-[#e8a82e] to-[#c9952a] rounded-full" />
                        <div>
                            <h1 className="text-3xl font-bold text-[#0f2d56] font-display tracking-tight">Gestión de Profesores</h1>
                            <p className="text-[#64748b] text-sm font-light mt-0.5">Visualiza y administra el equipo docente</p>
                        </div>
                    </div>
                    <button
                        onClick={() => navigate('/admin/teachers/new')}
                        className="px-5 py-2.5 bg-[#0f2d56] text-white rounded-xl font-semibold hover:bg-[#1a4a7a] transition-all shadow-md text-sm"
                    >
                        + Nuevo Profesor
                    </button>
                </div>

                {loading ? (
                    <div className="flex justify-center py-20">
                        <div className="w-8 h-8 border-2 border-[#c9952a] border-t-transparent rounded-full animate-spin" />
                    </div>
                ) : (
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {teachers.map((t) => (
                            <div key={t.id} className="bg-white rounded-2xl p-6 shadow-sm border border-[#e2e8f0] hover:border-[#c9952a]/30 hover:shadow-lg transition-all duration-300">
                                <div className="flex items-center gap-4 mb-4">
                                    <div className="w-14 h-14 rounded-full bg-[#c9952a]/10 text-[#c9952a] flex items-center justify-center font-bold text-lg uppercase">
                                        {t.user?.nombre?.charAt(0)}
                                    </div>
                                    <div>
                                        <p className="font-semibold text-[#0f2d56]">{t.user?.nombre}</p>
                                        <p className="text-xs text-[#64748b]">{t.especialidad}</p>
                                    </div>
                                </div>
                                <p className="text-sm text-[#64748b] line-clamp-2 mb-4">{t.descripcion}</p>
                                <div className="flex items-center justify-between pt-4 border-t border-[#e2e8f0]">
                                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#0f2d56]/5 text-[#0f2d56]">
                                        <span className="w-1.5 h-1.5 rounded-full bg-[#22c55e]" />
                                        Activo
                                    </span>
                                    <div className="flex gap-2">
                                        <button
                                            onClick={() => navigate(`/admin/teachers/${t.id}`)}
                                            className="px-3 py-1.5 rounded-lg bg-[#0f2d56]/5 text-[#0f2d56] hover:bg-[#0f2d56]/10 transition text-xs font-semibold"
                                        >
                                            Editar
                                        </button>
                                        <button
                                            onClick={() => handleDelete(t.id)}
                                            className="px-3 py-1.5 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 transition text-xs font-semibold"
                                        >
                                            Eliminar
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                        {teachers.length === 0 && (
                            <div className="col-span-full text-center py-16 text-[#94a3b8] text-sm bg-white rounded-2xl border border-[#e2e8f0]">
                                No hay profesores registrados
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}

export default AdminTeachers;
