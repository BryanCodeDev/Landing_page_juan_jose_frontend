import { useForm } from 'react-hook-form';
import { useNavigate, Link } from 'react-router-dom';
import api from '../../services/api';
import useAuthStore from '../../store/authStore';

function Login() {
    const { register, handleSubmit, formState: { errors } } = useForm();
    const navigate = useNavigate();
    const login = useAuthStore((state) => state.login);

    const onSubmit = async (data) => {
        try {
            const response = await api.post('/auth/login', data);
            login(response.data.user, response.data.token);
            navigate('/dashboard');
        } catch (error) {
            alert(error.response?.data?.message || 'Error al iniciar sesión');
        }
    };

    return (
        <div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg w-full max-w-md">
            <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-8">
                Bienvenido de Vuelta
            </h2>
            <p className="text-center text-gray-600 dark:text-gray-400 mb-6">
                Inicia sesión para continuar tu aprendizaje
            </p>
            
            <form onSubmit={handleSubmit(onSubmit)}>
                <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Email
                    </label>
                    <input
                        {...register('email', { required: 'El email es requerido' })}
                        type="email"
                        className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent ${errors.email ? 'border-red-500' : 'border-gray-300'}`}
                        placeholder="tu@email.com"
                    />
                    {errors.email && (
                        <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
                    )}
                </div>
                
                <div className="mb-6">
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Contraseña
                    </label>
                    <input
                        {...register('password', { required: 'La contraseña es requerida' })}
                        type="password"
                        className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent ${errors.password ? 'border-red-500' : 'border-gray-300'}`}
                        placeholder="Tu contraseña"
                    />
                    {errors.password && (
                        <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>
                    )}
                </div>

                <button 
                    type="submit" 
                    className="w-full py-3 bg-primary text-white rounded-lg font-semibold hover:bg-primary-dark transition"
                >
                    Iniciar Sesión
                </button>
            </form>

            <p className="mt-6 text-center text-sm text-gray-600 dark:text-gray-400">
                ¿No tienes cuenta? <Link to="/register" className="text-primary font-medium hover:underline">Regístrate aquí</Link>
            </p>
        </div>
    );
}

export default Login;