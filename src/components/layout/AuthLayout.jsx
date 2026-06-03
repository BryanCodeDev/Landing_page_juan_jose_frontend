import { Link } from 'react-router-dom';

/**
 * AuthLayout — wrapper mínimo para páginas de auth secundarias
 * (ej: forgot-password, reset-password).
 * Login y Register tienen su propio layout split integrado.
 */
export default function AuthLayout({ children }) {
    return (
        <div className="min-h-screen flex flex-col bg-[#f8f9fc]">

            {/* Mini header */}
            <div className="h-14 flex items-center px-6 bg-[#0f2d56] border-b border-white/10">
                <Link to="/" className="flex items-center gap-2 group">
                    <span className="w-2 h-2 rounded-full bg-[#e8a82e] group-hover:scale-125 transition-transform" />
                    <span className="font-serif text-lg font-bold text-white">
                        EnglishMentor
                    </span>
                </Link>
            </div>

            {/* Content */}
            <div className="flex-1 flex items-center justify-center px-4 py-12">
                <div className="w-full max-w-md">

                    {/* Card wrapper */}
                    <div className="bg-white border border-gray-100 rounded-2xl shadow-sm p-8">
                        {children}
                    </div>

                    {/* Footer link */}
                    <p className="mt-6 text-center text-sm text-gray-400 font-light">
                        ¿Necesitas ayuda?{' '}
                        <a href="mailto:soporte@englishmentor.co" className="text-[#0f2d56] font-medium hover:underline">
                            Contáctanos
                        </a>
                    </p>
                </div>
            </div>
        </div>
    );
}