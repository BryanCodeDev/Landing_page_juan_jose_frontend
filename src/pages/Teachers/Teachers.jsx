import { useEffect, useState } from 'react';
import api from '../../services/api';

function Teachers() {
    const [teachers, setTeachers] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchTeachers = async () => {
        try {
            const response = await api.get('/teachers');
            setTeachers(response.data);
        } catch (error) {
            console.error('Error fetching teachers:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTeachers();
    }, []);

    if (loading) return <div className="p-8 text-center">Cargando profesores...</div>;

    return (
        <div className="max-w-7xl mx-auto px-4 py-12">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
                Nuestros Profesores
            </h1>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {teachers.map(teacher => (
                    <div key={teacher.id} className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow text-center">
                        <img 
                            src={teacher.user?.foto_perfil || 'https://ui-avatars.com/api/?name=' + teacher.user?.nombre + '&background=2563eb&color=fff'} 
                            alt={teacher.user?.nombre}
                            className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                        />
                        <h3 className="text-xl font-semibold text-gray-900 dark:text-white">{teacher.user?.nombre}</h3>
                        <p className="text-primary font-medium">{teacher.especialidad}</p>
                        <p className="text-gray-600 dark:text-gray-400 mt-3 text-sm">
                            {teacher.descripcion}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Teachers;