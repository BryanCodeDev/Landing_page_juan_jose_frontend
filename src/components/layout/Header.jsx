import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import useAuthStore from '../../store/authStore';

export default function Header() {
    const { isAuthenticated, user, logout } = useAuthStore();
    const navigate = useNavigate();
    const [menuOpen, setMenuOpen] = useState(false);

    const handleLogout = () => {
        logout();
        navigate('/');
        setMenuOpen(false);
    };

    return (
        <header className="bg-[#0f2d56] border-b border-white/10 sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">

                    {/* Logo */}
                    <Link
                        to="/"
                        className="flex items-center gap-2 group"
                    >
                        <span className="w-2 h-2 rounded-full bg-[#e8a82e] group-hover:scale-125 transition-transform" />
                        <span className="font-serif text-xl font-bold text-white tracking-tight">
                            EnglishMentor
                        </span>
                    </Link>

                    {/* Desktop Nav */}
                    <nav className="hidden md:flex items-center gap-1">
                        {isAuthenticated ? (
                            <>
                                {/* Avatar + nombre */}
                                <div className="flex items-center gap-2 mr-3">
                                    <div className="w-8 h-8 rounded-full bg-[#c9952a]/20 border border-[#c9952a]/40 flex items-center justify-center text-[#e8a82e] text-xs font-semibold uppercase">
                                        {user?.nombre?.charAt(0) ?? 'U'}
                                    </div>
                                    <span className="text-white/70 text-sm font-light">
                                        {user?.nombre}
                                    </span>
                                </div>

                                <Link
                                    to="/dashboard"
                                    className="text-white/70 hover:text-white text-sm font-medium px-3 py-2 rounded-lg hover:bg-white/5 transition"
                                >
                                    Dashboard
                                </Link>

                                <button
                                    onClick={handleLogout}
                                    className="ml-2 flex items-center gap-2 text-sm font-semibold text-white bg-white/10 hover:bg-white/15 border border-white/15 px-4 py-2 rounded-lg transition"
                                >
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true">
                                        <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                                        <polyline points="16 17 21 12 16 7" />
                                        <line x1="21" y1="12" x2="9" y2="12" />
                                    </svg>
                                    Cerrar Sesión
                                </button>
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
                                    className="ml-1 text-sm font-semibold text-[#0f2d56] bg-[#c9952a] hover:bg-[#e8a82e] px-4 py-2 rounded-lg transition"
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
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                                <line x1="18" y1="6" x2="6" y2="18" />
                                <line x1="6" y1="6" x2="18" y2="18" />
                            </svg>
                        ) : (
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                                <line x1="3" y1="6" x2="21" y2="6" />
                                <line x1="3" y1="12" x2="21" y2="12" />
                                <line x1="3" y1="18" x2="21" y2="18" />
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
                            <div className="flex items-center gap-2 px-2 py-2 mb-1">
                                <div className="w-8 h-8 rounded-full bg-[#c9952a]/20 border border-[#c9952a]/40 flex items-center justify-center text-[#e8a82e] text-xs font-semibold uppercase">
                                    {user?.nombre?.charAt(0) ?? 'U'}
                                </div>
                                <span className="text-white/70 text-sm">{user?.nombre}</span>
                            </div>
                            <Link
                                to="/dashboard"
                                onClick={() => setMenuOpen(false)}
                                className="text-white/80 hover:text-white text-sm font-medium px-3 py-2 rounded-lg hover:bg-white/5 transition"
                            >
                                Dashboard
                            </Link>
                            <button
                                onClick={handleLogout}
                                className="text-left text-white/80 hover:text-white text-sm font-medium px-3 py-2 rounded-lg hover:bg-white/5 transition"
                            >
                                Cerrar Sesión
                            </button>
                        </>
                    ) : (
                        <>
                            <Link
                                to="/login"
                                onClick={() => setMenuOpen(false)}
                                className="text-white/80 hover:text-white text-sm font-medium px-3 py-2 rounded-lg hover:bg-white/5 transition"
                            >
                                Iniciar Sesión
                            </Link>
                            <Link
                                to="/register"
                                onClick={() => setMenuOpen(false)}
                                className="text-center text-sm font-semibold text-[#0f2d56] bg-[#c9952a] hover:bg-[#e8a82e] px-4 py-2 rounded-lg transition mt-1"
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