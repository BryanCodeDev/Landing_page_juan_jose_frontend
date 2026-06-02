import { useForm } from 'react-hook-form';
import { useEffect } from 'react';
import api from '../../services/api';
import useAuthStore from '../../store/authStore';

function Profile() {
    const { register, handleSubmit, setValue } = useForm();
    const { user, updateUser } = useAuthStore();

    useEffect(() => {
        if (user) {
            setValue('nombre', user.nombre);
            setValue('telefono', user.telefono);
            setValue('email', user.email);
        }
    }, [user, setValue]);

    const onSubmit = async (data) => {
        try {
            const response = await api.put('/users/profile', data);
            updateUser(response.data.user);
            alert('¡Perfil actualizado correctamente!');
        } catch (error) {
            alert(error.response?.data?.message || 'Error al actualizar perfil');
        }
    };

    return (
        <div className="max-w-3xl mx-auto px-4 py-12">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
                Mi Perfil
            </h1>
            
            <div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow">
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Username
                        </label>
                        <input
                            defaultValue={user?.username}
                            disabled
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 dark:bg-gray-700"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Nombre Completo
                        </label>
                        <input
                            {...register('nombre', { required: true })}
                            type="text"
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Teléfono
                        </label>
                        <input
                            {...register('telefono')}
                            type="tel"
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Email
                        </label>
                        <input
                            {...register('email', { required: true })}
                            type="email"
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                        />
                    </div>

                    <button type="submit" className="px-6 py-3 bg-primary text-white rounded-lg font-semibold hover:bg-primary-dark transition">
                        Guardar Cambios
                    </button>
                </form>
            </div>
        </div>
    );
}

export default Profile;