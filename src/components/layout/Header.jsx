import { Link, useNavigate } from 'react-router-dom';
import useAuthStore from '../../store/authStore';

function Header() {
    const { isAuthenticated, user, logout } = useAuthStore();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <header className="bg-white dark:bg-gray-900 shadow-sm border-b border-gray-200 dark:border-gray-700">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    <Link to="/" className="text-2xl font-bold text-primary">
                        EnglishMentor
                    </Link>
                    
                    <nav className="flex items-center space-x-4">
                        {isAuthenticated ? (
                            <>
                                <span className="text-gray-600 dark:text-gray-300">
                                    Hola, {user?.nombre}
                                </span>
                                <Link 
                                    to="/dashboard" 
                                    className="text-gray-600 dark:text-gray-300 hover:text-primary"
                                >
                                    Dashboard
                                </Link>
                                <button 
                                    onClick={handleLogout}
                                    className="px-4 py-2 bg-primary text-white rounded hover:bg-primary-dark transition"
                                >
                                    Cerrar Sesión
                                </button>
                            </>
                        ) : (
                            <>
                                <Link 
                                    to="/login" 
                                    className="text-gray-600 dark:text-gray-300 hover:text-primary"
                                >
                                    Iniciar Sesión
                                </Link>
                                <Link 
                                    to="/register" 
                                    className="px-4 py-2 bg-primary text-white rounded hover:bg-primary-dark transition"
                                >
                                    Registrarse
                                </Link>
                            </>
                        )}
                    </nav>
                </div>
            </div>
        </header>
    );
}

export default Header;