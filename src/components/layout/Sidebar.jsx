import { NavLink, Link, useLocation } from 'react-router-dom';
import useAuthStore from '../../store/authStore';

const sidebarItems = [
    {
        role: 'admin',
        label: 'Dashboard',
        path: '/admin',
        icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6',
    },
    {
        role: 'admin',
        label: 'Usuarios',
        path: '/admin/users',
        icon: 'M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z',
    },
    {
        role: 'admin',
        label: 'Profesores',
        path: '/admin/teachers',
        icon: 'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z',
    },
    {
        role: 'admin',
        label: 'Reservas',
        path: '/admin/bookings',
        icon: 'M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z',
    },
];

const roleLabels = {
    admin: 'Admin Panel',
    profesor: 'Panel Profesor',
};

export default function Sidebar({ basePath }) {
    const { user } = useAuthStore();
    const rol = user?.rol || 'usuario';
    const location = useLocation();

    const items = sidebarItems.filter((item) => item.role === rol && item.path.startsWith(basePath));

    return (
        <aside className="w-72 bg-[#0f2d56] text-white flex flex-col fixed h-full shadow-2xl z-50">
            {/* Logo */}
            <div className="p-6 border-b border-white/10">
                <Link to={basePath} className="flex items-center gap-3 group">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#e8a82e] to-[#c9952a] flex items-center justify-center text-[#0f2d56] font-bold text-sm shadow-lg group-hover:scale-105 transition-transform">
                        {rol === 'admin' ? 'A' : 'P'}
                    </div>
                    <div>
                        <h2 className="font-display font-bold text-lg leading-tight text-white">{roleLabels[rol] || 'Panel'}</h2>
                        <p className="text-xs text-white/40 font-light">EnglishMentor</p>
                    </div>
                </Link>
            </div>

            {/* Navigation */}
            <nav className="flex-1 overflow-y-auto px-4 py-6 space-y-1 scrollbar-thin">
                {items.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        end={item.path === basePath}
                        className={({ isActive }) =>
                            `flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all duration-200 font-medium ${
                                isActive || (item.path === basePath && location.pathname === basePath)
                                    ? 'bg-[#c9952a] text-[#0f2d56] shadow-lg'
                                    : 'text-white/70 hover:text-white hover:bg-white/5'
                            }`
                        }
                    >
                        <svg
                            className="w-5 h-5"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            viewBox="0 0 24 24"
                        >
                            <path d={item.icon} />
                        </svg>
                        {item.label}
                    </NavLink>
                ))}
            </nav>

            {/* Footer */}
            <div className="p-4 border-t border-white/10">
                <Link
                    to="/"
                    className="flex items-center gap-3 px-4 py-3 rounded-xl text-white/60 hover:text-white hover:bg-white/5 transition-all font-medium"
                >
                    <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        viewBox="0 0 24 24"
                    >
                        <path d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                    </svg>
                    Volver al sitio
                </Link>
            </div>
        </aside>
    );
}
