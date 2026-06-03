import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../../services/api';

function AdminUserForm() {
    const { id } = useParams();
    const navigate = useNavigate();
    const isEdit = Boolean(id);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [form, setForm] = useState({
        username: '',
        nombre: '',
        telefono: '',
        email: '',
        password: '',
        rol: 'usuario',
        activo: true,
    });

    useEffect(() => {
        if (id) {
            api.get(`/users/${id}`).then(r => {
                const u = r.data;
                setForm({
                    username: u.username || '',
                    nombre: u.nombre || '',
                    telefono: u.telefono || '',
                    email: u.email || '',
                    password: '',
                    rol: u.rol || 'usuario',
                    activo: u.activo ?? true,
                });
            }).catch(() => navigate('/admin/users'));
        }
    }, [id, navigate]);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleCheckbox = (e) => {
        setForm({ ...form, activo: e.target.checked });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            if (isEdit) {
                await api.put(`/users/${id}`, form);
                alert('Usuario actualizado correctamente');
            } else {
                if (!form.password) {
                    setError('La contraseña es requerida');
                    setLoading(false);
                    return;
                }
                await api.post('/users', form);
                alert('Usuario creado correctamente');
            }
            navigate('/admin/users');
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
                            {isEdit ? 'Editar Usuario' : 'Crear Usuario'}
                        </h1>
                        <p className="text-[#64748b] text-sm font-light mt-0.5">
                            {isEdit ? 'Modifica los datos del usuario' : 'Completa la información para crear un nuevo usuario'}
                        </p>
                    </div>
                </div>

                {error && (
                    <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-100 text-red-700 text-sm">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-sm border border-[#e2e8f0] p-8 space-y-5">
                    <div className="grid md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-[#0f2d56] mb-2">Username</label>
                            <input name="username" value={form.username} onChange={handleChange} disabled={isEdit} className="w-full px-4 py-3 rounded-xl border border-[#e2e8f0] bg-[#f8f9fc] text-[#0f2d56] disabled:cursor-not-allowed" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-[#0f2d56] mb-2">Nombre Completo</label>
                            <input name="nombre" value={form.nombre} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-[#e2e8f0] bg-white text-[#0f2d56] focus:ring-2 focus:ring-[#c9952a]/30 focus:border-[#c9952a] transition-all" />
                        </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-[#0f2d56] mb-2">Email</label>
                            <input name="email" type="email" value={form.email} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-[#e2e8f0] bg-white text-[#0f2d56] focus:ring-2 focus:ring-[#c9952a]/30 focus:border-[#c9952a] transition-all" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-[#0f2d56] mb-2">Teléfono</label>
                            <input name="telefono" value={form.telefono} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-[#e2e8f0] bg-white text-[#0f2d56] focus:ring-2 focus:ring-[#c9952a]/30 focus:border-[#c9952a] transition-all" />
                        </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-[#0f2d56] mb-2">Contraseña {isEdit ? '(dejar vacío para mantener)' : ''}</label>
                            <input name="password" type="password" value={form.password} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-[#e2e8f0] bg-white text-[#0f2d56] focus:ring-2 focus:ring-[#c9952a]/30 focus:border-[#c9952a] transition-all" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-[#0f2d56] mb-2">Rol</label>
                            <select name="rol" value={form.rol} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-[#e2e8f0] bg-white text-[#0f2d56] focus:ring-2 focus:ring-[#c9952a]/30 focus:border-[#c9952a] transition-all">
                                <option value="usuario">Usuario</option>
                                <option value="profesor">Profesor</option>
                                <option value="admin">Admin</option>
                            </select>
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        <input id="activo" type="checkbox" checked={form.activo} onChange={handleCheckbox} className="w-4 h-4 rounded border-[#e2e8f0] text-[#c9952a] focus:ring-[#c9952a]/30" />
                        <label htmlFor="activo" className="text-sm text-[#0f2d56] font-medium">Usuario activo</label>
                    </div>

                    <div className="flex gap-3 pt-2">
                        <button type="submit" disabled={loading} className="px-8 py-3 bg-[#0f2d56] text-white rounded-xl font-semibold hover:bg-[#1a4a7a] transition-all shadow-md disabled:opacity-50">
                            {loading ? 'Guardando...' : (isEdit ? 'Actualizar' : 'Crear Usuario')}
                        </button>
                        <button type="button" onClick={() => navigate('/admin/users')} className="px-8 py-3 bg-white border border-[#e2e8f0] text-[#0f2d56] rounded-xl font-semibold hover:bg-[#f8f9fc] transition-all">
                            Cancelar
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default AdminUserForm;
