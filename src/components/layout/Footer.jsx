import { Link } from 'react-router-dom';

const footerLinks = {
    Plataforma: [
        { label: 'Inicio', to: '/' },
        { label: 'Cómo funciona', to: '/#how-it-works' },
        { label: 'Profesores', to: '/teachers' },
        { label: 'Precios', to: '/pricing' },
    ],
    Cuenta: [
        { label: 'Registrarse', to: '/register' },
        { label: 'Iniciar Sesión', to: '/login' },
        { label: 'Dashboard', to: '/dashboard' },
        { label: 'Mi Perfil', to: '/profile' },
    ],
    Legal: [
        { label: 'Términos de Servicio', to: '/terms' },
        { label: 'Política de Privacidad', to: '/privacy' },
        { label: 'Cookies', to: '/cookies' },
    ],
};

export default function Footer() {
    return (
        <footer className="bg-[#0b2040] text-white">

            {/* Main content */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

                    {/* Brand column */}
                    <div className="lg:col-span-1">
                        <Link to="/" className="flex items-center gap-2 group mb-4">
                            <span className="w-2 h-2 rounded-full bg-[#e8a82e] group-hover:scale-125 transition-transform" />
                            <span className="font-serif text-xl font-bold text-white">
                                EnglishMentor
                            </span>
                        </Link>
                        <p className="text-white/50 text-sm font-light leading-relaxed mb-6">
                            Conectamos estudiantes con profesores certificados para una experiencia de aprendizaje personalizada y efectiva.
                        </p>
                        {/* Social icons */}
                        <div className="flex items-center gap-3">
                            {[
                                {
                                    label: 'Instagram',
                                    href: '#',
                                    icon: (
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                                            <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                                            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                                            <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                                        </svg>
                                    ),
                                },
                                {
                                    label: 'LinkedIn',
                                    href: '#',
                                    icon: (
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                                            <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                                            <rect x="2" y="9" width="4" height="12" />
                                            <circle cx="4" cy="4" r="2" />
                                        </svg>
                                    ),
                                },
                                {
                                    label: 'WhatsApp',
                                    href: '#',
                                    icon: (
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                                            <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                                        </svg>
                                    ),
                                },
                            ].map((s) => (
                                <a
                                    key={s.label}
                                    href={s.href}
                                    aria-label={s.label}
                                    className="w-8 h-8 rounded-lg bg-white/5 hover:bg-[#c9952a]/20 border border-white/10 hover:border-[#c9952a]/40 flex items-center justify-center text-white/50 hover:text-[#e8a82e] transition"
                                >
                                    {s.icon}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Link columns */}
                    {Object.entries(footerLinks).map(([group, links]) => (
                        <div key={group}>
                            <h4 className="text-xs font-semibold tracking-widest uppercase text-[#c9952a] mb-4">
                                {group}
                            </h4>
                            <ul className="flex flex-col gap-2">
                                {links.map((l) => (
                                    <li key={l.label}>
                                        <Link
                                            to={l.to}
                                            className="text-white/50 hover:text-white text-sm font-light transition"
                                        >
                                            {l.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>

            {/* Bottom bar */}
            <div className="border-t border-white/8">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
                    <p className="text-white/35 text-xs font-light">
                        © {new Date().getFullYear()} EnglishMentor. Todos los derechos reservados.
                    </p>
                    <p className="text-white/25 text-xs font-light">
                        Hecho con <span className="text-[#c9952a]">♥</span> en Colombia
                    </p>
                </div>
            </div>
        </footer>
    );
}