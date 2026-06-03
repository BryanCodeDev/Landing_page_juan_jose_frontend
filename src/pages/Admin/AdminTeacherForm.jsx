import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../../services/api';

function AdminTeacherForm() {
    const { id } = useParams();
    const navigate = useNavigate();
    const isEdit = Boolean(id);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [users, setUsers] = useState([]);
    const [form, setForm] = useState({
        user_id: '',
        descripcion: '',
        especialidad: '',
        disponibilidad: '[]',
    });

    useEffect(() => {
        api.get('/users').then(r => setUsers(r.data.filter(u => u.rol === 'usuario' || u.rol === 'profesor'))).catch(console.error);
    }, []);

    useEffect(() => {
        if (id) {
            api.get(`/teachers/${id}`).then(r => {
                const t = r.data;
                setForm({
                    user_id: t.user?.id || '',
                    descripcion: t.descripcion || '',
                    especialidad: t.especialidad || '',
                    disponibilidad: t.disponibilidad ? JSON.stringify(t.disponibilidad) : '[]',
                });
            }).catch(() => navigate('/admin/teachers'));
        }
    }, [id, navigate]);

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            const payload = {
                ...form,
                disponibilidad: JSON.parse(form.disponibilidad || '[]'),
            };
            if (isEdit) {
                await api.put(`/teachers/${id}`, payload);
                alert('Profesor actualizado correctamente');
            } else {
                await api.post('/teachers', payload);
                alert('Profesor creado correctamente');
            }
            navigate('/admin/teachers');
        } catch (err) {
            setError(err.response?.data?.message || 'Error al guardar');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen" style={{ background: '#f8f9fc' }}>
            <div className="px-8 pt-10 max-w-3xl">
                <div className="mb-8 flex items-center gap-3">
                    <div className="w-1.5 h-8 bg-gradient-to-b from-[#e8a82e] to-[#c9952a] rounded-full" />
                    <div>
                        <h1 className="text-3xl font-bold text-[#0f2d56] font-display tracking-tight">
                            {isEdit ? 'Editar Profesor' : 'Crear Profesor'}
                        </h1>
                        <p className="text-[#64748b] text-sm font-light mt-0.5">
                            {isEdit ? 'Modifica los datos del profesor' : 'Completa la información para crear un nuevo perfil'}
                        </p>
                    </div>
                </div>

                {error && (
                    <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-100 text-red-700 text-sm">{error}</div>
                )}

                <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-sm border border-[#e2e8f0] p-8 space-y-5">
                    <div>
                        <label className="block text-sm font-medium text-[#0f2d56] mb-2">Usuario</label>
                        <select name="user_id" value={form.user_id} onChange={handleChange} disabled={isEdit} className="w-full px-4 py-3 rounded-xl border border-[#e2e8f0] bg-[#f8f9fc] text-[#0f2d56] disabled:cursor-not-allowed">
                            <option value="">Selecciona un usuario</option>
                            {users.map(u => (
                                <option key={u.id} value={u.id}>{u.nombre} (@{u.username})</option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-[#0f2d56] mb-2">Especialidad</label>
                        <input name="especialidad" value={form.especialidad} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-[#e2e8f0] bg-white text-[#0f2d56] focus:ring-2 focus:ring-[#c9952a]/30 focus:border-[#c9952a] transition-all" />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-[#0f2d56] mb-2">Descripción</label>
                        <textarea name="descripcion" value={form.descripcion} onChange={handleChange} rows="3" className="w-full px-4 py-3 rounded-xl border border-[#e2e8f0] bg-white text-[#0f2d56] focus:ring-2 focus:ring-[#c9952a]/30 focus:border-[#c9952a] transition-all" />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-[#0f2d56] mb-2">Disponibilidad (JSON)</label>
                        <textarea name="disponibilidad" value={form.disponibilidad} onChange={handleChange} rows="3" className="w-full px-4 py-3 rounded-xl border border-[#e2e8f0] bg-white text-[#0f2d56] focus:ring-2 focus:ring-[#c9952a]/30 focus:border-[#c9952a] transition-all font-mono text-xs" />
                    </div>

                    <div className="flex gap-3 pt-2">
                        <button type="submit" disabled={loading} className="px-8 py-3 bg-[#0f2d56] text-white rounded-xl font-semibold hover:bg-[#1a4a7a] transition-all shadow-md disabled:opacity-50">
                            {loading ? 'Guardando...' : (isEdit ? 'Actualizar' : 'Crear Profesor')}
                        </button>
                        <button type="button" onClick={() => navigate('/admin/teachers')} className="px-8 py-3 bg-white border border-[#e2e8f0] text-[#0f2d56] rounded-xl font-semibold hover:bg-[#f8f9fc] transition-all">
                            Cancelar
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default AdminTeacherForm;
