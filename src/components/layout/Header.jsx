import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import useAuthStore from '../../store/authStore';

export default function Header() {
    const { isAuthenticated, user, logout } = useAuthStore();
    const navigate = useNavigate();
    const location = useLocation();
    const [menuOpen, setMenuOpen] = useState(false);
    const [profileOpen, setProfileOpen] = useState(false);
    const profileRef = useRef(null);

    const handleLogout = () => {
        logout();
        navigate('/');
        setProfileOpen(false);
    };

    useEffect(() => {
        setMenuOpen(false);
        setProfileOpen(false);
    }, [location.pathname]);

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (profileRef.current && !profileRef.current.contains(e.target)) {
                setProfileOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const getDashboardPath = () => {
        if (!user) return '/login';
        switch (user.rol) {
            case 'admin': return '/admin';
            case 'profesor': return '/teacher';
            default: return '/dashboard';
        }
    };

    return (
        <header className="bg-[#0f2d56] border-b border-white/10 sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">

                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-2 group">
                        <span className="w-2 h-2 rounded-full bg-[#e8a82e] group-hover:scale-125 transition-transform" />
                        <span className="font-serif text-xl font-bold text-white tracking-tight">
                            EnglishMentor
                        </span>
                    </Link>

                    {/* Desktop Nav */}
                    <nav className="hidden md:flex items-center gap-6">
                        {isAuthenticated ? (
                            <>
                                <Link
                                    to={getDashboardPath()}
                                    className="text-white/70 hover:text-white text-sm font-medium px-3 py-2 rounded-lg hover:bg-white/5 transition"
                                >
                                    Dashboard
                                </Link>

                                <div className="relative" ref={profileRef}>
                                    <button
                                        onClick={() => setProfileOpen(!profileOpen)}
                                        className="flex items-center gap-2 hover:bg-white/5 rounded-full pl-1 pr-3 py-1 transition"
                                    >
                                        <div className="w-8 h-8 rounded-full bg-[#c9952a]/20 border border-[#c9952a]/40 flex items-center justify-center text-[#e8a82e] text-xs font-semibold uppercase">
                                            {user?.nombre?.charAt(0) ?? 'U'}
                                        </div>
                                        <span className="text-white/90 text-sm font-medium">
                                            {user?.nombre?.split(' ')[0]}
                                        </span>
                                        <svg className="w-4 h-4 text-white/50" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                                            <polyline points="6 9 12 15 18 9" />
                                        </svg>
                                    </button>

                                    {/* Dropdown */}
                                    {profileOpen && (
                                        <div className="absolute right-0 mt-2 w-56 bg-white rounded-default shadow-xl border border-gray-100 py-2 z-50">
                                            <div className="px-4 py-3 border-b border-gray-100">
                                                <p className="text-sm font-semibold text-gray-900">{user?.nombre}</p>
                                                <p className="text-xs text-gray-500 mt-0.5">{user?.email}</p>
                                                <span className="inline-block mt-1.5 px-2 py-0.5 text-xs font-medium rounded-full bg-navy/10 text-navy capitalize">
                                                    {user?.rol}
                                                </span>
                                            </div>

                                            <div className="py-1">
                                                <Link
                                                    to="/profile"
                                                    onClick={() => setProfileOpen(false)}
                                                    className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-navy/5 hover:text-navy transition"
                                                >
                                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                                                        <path d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                                    </svg>
                                                    Mi Perfil
                                                </Link>
                                                <Link
                                                    to="/booking"
                                                    onClick={() => setProfileOpen(false)}
                                                    className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-navy/5 hover:text-navy transition"
                                                >
                                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                                                        <path d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                                    </svg>
                                                    Agendar Clase
                                                </Link>
                                                <Link
                                                    to="/my-classes"
                                                    onClick={() => setProfileOpen(false)}
                                                    className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-navy/5 hover:text-navy transition"
                                                >
                                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                                                        <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                                                    </svg>
                                                    Mis Clases
                                                </Link>
                                            </div>

                                            <div className="border-t border-gray-100 pt-1">
                                                <button
                                                    onClick={handleLogout}
                                                    className="flex items-center gap-3 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition w-full text-left"
                                                >
                                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                                                        <path d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                                                    </svg>
                                                    Cerrar Sesión
                                                </button>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </>
                        ) : (
                            <>
                                <Link
                                    to="/login"
                                    className="text-white/70 hover:text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-white/5 transition"
                                >
                                    Iniciar Sesión
                                </Link>
                                <Link
                                    to="/register"
                                    className="text-sm font-semibold text-[#0f2d56] bg-[#c9952a] hover:bg-[#e8a82e] px-5 py-2 rounded-default transition"
                                >
                                    Registrarse Gratis
                                </Link>
                            </>
                        )}
                    </nav>

                    {/* Mobile hamburger */}
                    <button
                        className="md:hidden text-white/80 hover:text-white p-2"
                        onClick={() => setMenuOpen(!menuOpen)}
                        aria-label="Abrir menú"
                    >
                        {menuOpen ? (
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                <path strokeLinecap="round" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        ) : (
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                <path strokeLinecap="round" d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                        )}
                    </button>
                </div>
            </div>

            {/* Mobile dropdown */}
            {menuOpen && (
                <div className="md:hidden border-t border-white/10 bg-[#0f2d56] px-4 pb-4 pt-3 flex flex-col gap-1">
                    {isAuthenticated ? (
                        <>
                            <div className="flex items-center gap-3 px-3 py-3 mb-2 bg-white/5 rounded-default">
                                <div className="w-10 h-10 rounded-full bg-[#c9952a]/20 border border-[#c9952a]/40 flex items-center justify-center text-[#e8a82e] text-sm font-semibold uppercase">
                                    {user?.nombre?.charAt(0) ?? 'U'}
                                </div>
                                <div>
                                    <p className="text-white text-sm font-medium">{user?.nombre}</p>
                                    <p className="text-white/50 text-xs capitalize">{user?.rol}</p>
                                </div>
                            </div>
                            <Link
                                to={getDashboardPath()}
                                onClick={() => setMenuOpen(false)}
                                className="text-white/80 hover:text-white text-sm font-medium px-3 py-2.5 rounded-default hover:bg-white/5 transition"
                            >
                                Dashboard
                            </Link>
                            <Link
                                to="/profile"
                                onClick={() => setMenuOpen(false)}
                                className="text-white/80 hover:text-white text-sm font-medium px-3 py-2.5 rounded-default hover:bg-white/5 transition"
                            >
                                Mi Perfil
                            </Link>
                            <button
                                onClick={handleLogout}
                                className="text-left text-red-300 hover:text-red-200 text-sm font-medium px-3 py-2.5 rounded-default hover:bg-white/5 transition"
                            >
                                Cerrar Sesión
                            </button>
                        </>
                    ) : (
                        <>
                            <Link
                                to="/login"
                                onClick={() => setMenuOpen(false)}
                                className="text-white/80 hover:text-white text-sm font-medium px-3 py-2.5 rounded-default hover:bg-white/5 transition"
                            >
                                Iniciar Sesión
                            </Link>
                            <Link
                                to="/register"
                                onClick={() => setMenuOpen(false)}
                                className="text-center text-sm font-semibold text-[#0f2d56] bg-[#c9952a] hover:bg-[#e8a82e] px-4 py-2.5 rounded-default transition mt-1"
                            >
                                Registrarse Gratis
                            </Link>
                        </>
                    )}
                </div>
            )}
        </header>
    );
}
