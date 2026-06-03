import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../../services/api';

function AdminUsers() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    const fetchUsers = async () => {
        try {
            const res = await api.get('/users');
            setUsers(res.data);
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { fetchUsers(); }, []);

    const handleDelete = async (id) => {
        if (!window.confirm('¿Eliminar este usuario?')) return;
        try {
            await api.delete(`/users/${id}`);
            fetchUsers();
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
                            <h1 className="text-3xl font-bold text-[#0f2d56] font-display tracking-tight">Gestión de Usuarios</h1>
                            <p className="text-[#64748b] text-sm font-light mt-0.5">Administra todas las cuentas de la plataforma</p>
                        </div>
                    </div>
                    <button onClick={() => navigate('/admin/users/new')} className="px-5 py-2.5 bg-[#0f2d56] text-white rounded-xl font-semibold hover:bg-[#1a4a7a] transition-all shadow-md text-sm">
                        + Nuevo Usuario
                    </button>
                </div>

                {loading ? (
                    <div className="flex justify-center py-20"><div className="w-8 h-8 border-2 border-[#c9952a] border-t-transparent rounded-full animate-spin" /></div>
                ) : (
                    <div className="bg-white rounded-2xl shadow-sm border border-[#e2e8f0] overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead>
                                    <tr className="border-b border-[#e2e8f0]" style={{ background: '#f8f9fc' }}>
                                        <th className="px-6 py-4 text-left text-xs font-semibold text-[#64748b] uppercase tracking-wider">Usuario</th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold text-[#64748b] uppercase tracking-wider">Email</th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold text-[#64748b] uppercase tracking-wider">Rol</th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold text-[#64748b] uppercase tracking-wider">Estado</th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold text-[#64748b] uppercase tracking-wider">Registro</th>
                                        <th className="px-6 py-4 text-right text-xs font-semibold text-[#64748b] uppercase tracking-wider">Acciones</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-[#e2e8f0]">
                                    {users.map((u) => (
                                        <tr key={u.id} className="hover:bg-[#f8f9fc] transition-colors">
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-9 h-9 rounded-full bg-[#0f2d56]/5 text-[#0f2d56] flex items-center justify-center text-xs font-bold uppercase">
                                                        {u.nombre?.charAt(0)}
                                                    </div>
                                                    <div>
                                                        <p className="font-medium text-[#0f2d56]">{u.nombre}</p>
                                                        <p className="text-xs text-[#64748b]">@{u.username}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-sm text-[#64748b]">{u.email}</td>
                                            <td className="px-6 py-4">
                                                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#0f2d56]/5 text-[#0f2d56] capitalize">{u.rol}</span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${u.activo ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
                                                    <span className={`w-1.5 h-1.5 rounded-full ${u.activo ? 'bg-green-500' : 'bg-red-500'}`} />
                                                    {u.activo ? 'Activo' : 'Inactivo'}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-sm text-[#94a3b8]">{new Date(u.created_at).toLocaleDateString('es-CO')}</td>
                                            <td className="px-6 py-4 text-right">
                                                <div className="flex items-center justify-end gap-2">
                                                    <button onClick={() => navigate(`/admin/users/${u.id}`)} className="px-3 py-1.5 rounded-lg bg-[#0f2d56]/5 text-[#0f2d56] hover:bg-[#0f2d56]/10 transition text-xs font-semibold">
                                                        Editar
                                                    </button>
                                                    <button onClick={() => handleDelete(u.id)} className="px-3 py-1.5 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 transition text-xs font-semibold">
                                                        Eliminar
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                    {users.length === 0 && (
                                        <tr><td colSpan={6} className="px-6 py-12 text-center text-[#94a3b8]">No hay usuarios registrados</td></tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

export default AdminUsers;
