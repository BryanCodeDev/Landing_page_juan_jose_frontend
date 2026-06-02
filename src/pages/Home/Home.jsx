function Home() {
    return (
        <div className="min-h-screen bg-white dark:bg-gray-900">
            {/* Hero Section */}
            <section className="relative bg-gradient-to-br from-primary/5 to-secondary/5 dark:from-primary/10 dark:to-secondary/10 py-20">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <h1 className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
                        Domina el Inglés con Mentores Expertos
                    </h1>
                    <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
                        Clases personalizadas 1:1 con profesores certificados. Aprende inglés de forma rápida y efectiva con nuestro método comprobado.
                    </p>
                    <a 
                        href="/register" 
                        className="inline-block px-8 py-4 bg-primary text-white rounded-lg text-lg font-semibold hover:bg-primary-dark transition transform hover:scale-105"
                    >
                        Comenzar Ahora - Es Gratis
                    </a>
                </div>
            </section>

            {/* Benefits Section */}
            <section className="py-20 bg-white dark:bg-gray-900">
                <div className="max-w-7xl mx-auto px-4">
                    <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-16">
                        ¿Por Qué Elegir EnglishMentor?
                    </h2>
                    <div className="grid md:grid-cols-3 gap-12">
                        <div className="text-center">
                            <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                                <svg className="w-10 h-10 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">Clases 1:1 Personalizadas</h3>
                            <p className="text-gray-600 dark:text-gray-400">Atención individualizada adaptada a tu nivel y objetivos específicos</p>
                        </div>
                        <div className="text-center">
                            <div className="w-20 h-20 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                                <svg className="w-10 h-10 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">Profesores Certificados</h3>
                            <p className="text-gray-600 dark:text-gray-400">Instructores nativos y certificados con años de experiencia</p>
                        </div>
                        <div className="text-center">
                            <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                                <svg className="w-10 h-10 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">Horarios Flexibles</h3>
                            <p className="text-gray-600 dark:text-gray-400">Reserva clases en el horario que mejor te convenga</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* How it Works */}
            <section className="py-20 bg-gray-50 dark:bg-gray-800">
                <div className="max-w-7xl mx-auto px-4">
                    <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-16">
                        Cómo Funciona
                    </h2>
                    <div className="grid md:grid-cols-3 gap-8">
                        <div className="text-center">
                            <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-xl">
                                1
                            </div>
                            <h3 className="font-semibold text-lg mb-2">Regístrate Gratis</h3>
                            <p className="text-gray-600 dark:text-gray-400">Crea tu cuenta en menos de 2 minutos</p>
                        </div>
                        <div className="text-center">
                            <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-xl">
                                2
                            </div>
                            <h3 className="font-semibold text-lg mb-2">Elige tu Profesor</h3>
                            <p className="text-gray-600 dark:text-gray-400">Selecciona entre nuestros especialistas en inglés</p>
                        </div>
                        <div className="text-center">
                            <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-xl">
                                3
                            </div>
                            <h3 className="font-semibold text-lg mb-2">Comienza a Aprender</h3>
                            <p className="text-gray-600 dark:text-gray-400">Reserva tu primera clase y genera fluidez</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section className="py-20 bg-white dark:bg-gray-900">
                <div className="max-w-7xl mx-auto px-4">
                    <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-16">
                        Testimonios
                    </h2>
                    <div className="grid md:grid-cols-2 gap-8">
                        <div className="bg-gray-50 dark:bg-gray-800 p-8 rounded-xl">
                            <p className="text-gray-700 dark:text-gray-300 mb-4 text-lg">
                                "Gracias a EnglishMentor mejoré mi inglés de nivel básico a conversacional en 4 meses. Las clases son dinámicas y los profesores muy preparados."
                            </p>
                            <p className="font-semibold text-primary">- María González, Ingeniera</p>
                        </div>
                        <div className="bg-gray-50 dark:bg-gray-800 p-8 rounded-xl">
                            <p className="text-gray-700 dark:text-gray-300 mb-4 text-lg">
                                "Perfecto para preparar exámenes internacionales. Mi nivel IELTS subió 1.5 puntos en 3 meses."
                            </p>
                            <p className="font-semibold text-primary">- Carlos Ruiz, Estudiante</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 bg-primary">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="text-3xl font-bold text-white mb-4">
                        ¡Transforma tu futuro hoy!
                    </h2>
                    <p className="text-blue-100 mb-8 text-lg">
                        Únete a cientos de estudiantes que ya alcanzaron sus metas con EnglishMentor
                    </p>
                    <a 
                        href="/register" 
                        className="inline-block px-8 py-4 bg-white text-primary rounded-lg font-semibold hover:bg-gray-100 transition"
                    >
                        Empezar Ahora
                    </a>
                </div>
            </section>
        </div>
    );
}

export default Home;