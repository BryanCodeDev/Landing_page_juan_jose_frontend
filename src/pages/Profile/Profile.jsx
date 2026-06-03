import { useForm } from 'react-hook-form';
import { useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../../services/api';
import useAuthStore from '../../store/authStore';

function Profile() {
    const { register, handleSubmit, setValue, formState: { errors } } = useForm();
    const navigate = useNavigate();
    const { user, updateUser } = useAuthStore();

    useEffect(() => {
        if (user) {
            setValue('username', user.username);
            setValue('nombre', user.nombre);
            setValue('telefono', user.telefono || '');
            setValue('email', user.email);
        }
    }, [user, setValue]);

    const onSubmit = async (data) => {
        try {
            const response = await api.put('/users/profile', data);
            updateUser(response.data.user);
            alert('Perfil actualizado correctamente');
        } catch (error) {
            alert(error.response?.data?.message || 'Error al actualizar perfil');
        }
    };

    return (
        <div className="min-h-screen" style={{ background: '#f8f9fc' }}>
            <div className="px-8 pt-10">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-[#0f2d56] font-display tracking-tight">Mi Perfil</h1>
                    <p className="text-[#64748b] text-sm font-light mt-1">Actualiza tu información personal</p>
                </div>

                <div className="bg-white rounded-2xl shadow-sm border border-[#e2e8f0] p-8 max-w-3xl">
                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                        <div className="flex items-center gap-5 pb-6 border-b border-[#e2e8f0]">
                            <div className="w-20 h-20 rounded-full bg-[#0f2d56]/5 flex items-center justify-center text-[#0f2d56] text-2xl font-bold font-display">
                                {user?.nombre?.charAt(0)}
                            </div>
                            <div>
                                <p className="text-lg font-semibold text-[#0f2d56]">{user?.nombre}</p>
                                <p className="text-sm text-[#64748b]">@{user?.username}</p>
                                <span className="inline-block mt-2 px-3 py-1 rounded-full text-xs font-semibold bg-[#c9952a]/10 text-[#c9952a] capitalize">
                                    {user?.rol}
                                </span>
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-[#0f2d56] mb-2">Username</label>
                            <input defaultValue={user?.username} disabled className="w-full px-4 py-3 rounded-xl border border-[#e2e8f0] bg-[#f8f9fc] text-[#64748b] cursor-not-allowed" />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-[#0f2d56] mb-2">Nombre Completo</label>
                            <input {...register('nombre', { required: true })} className="w-full px-4 py-3 rounded-xl border border-[#e2e8f0] bg-white text-[#0f2d56] focus:ring-2 focus:ring-[#c9952a]/30 focus:border-[#c9952a] transition-all" />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-[#0f2d56] mb-2">Teléfono</label>
                            <input {...register('telefono')} className="w-full px-4 py-3 rounded-xl border border-[#e2e8f0] bg-white text-[#0f2d56] focus:ring-2 focus:ring-[#c9952a]/30 focus:border-[#c9952a] transition-all" />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-[#0f2d56] mb-2">Email</label>
                            <input {...register('email', { required: true })} className="w-full px-4 py-3 rounded-xl border border-[#e2e8f0] bg-white text-[#0f2d56] focus:ring-2 focus:ring-[#c9952a]/30 focus:border-[#c9952a] transition-all" />
                        </div>

                        <div className="flex gap-3 pt-2">
                            <button type="submit" className="px-6 py-3 bg-[#0f2d56] text-white rounded-xl font-semibold hover:bg-[#1a4a7a] transition-all shadow-md">
                                Guardar Cambios
                            </button>
                            <button type="button" onClick={() => navigate(-1)} className="px-6 py-3 bg-white border border-[#e2e8f0] text-[#0f2d56] rounded-xl font-semibold hover:bg-[#f8f9fc] transition-all">
                                Cancelar
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default Profile;
