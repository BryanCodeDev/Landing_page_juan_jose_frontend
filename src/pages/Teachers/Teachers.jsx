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
    <div className="min-h-screen" style={{ background: '#f8f9fc' }}>
      <div className="px-8 pt-10">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-[#0f2d56] font-display tracking-tight">Nuestros Profesores</h1>
          <p className="text-[#64748b] text-sm font-light mt-1">Conoce al equipo de mentores certificados</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {teachers.map((teacher) => (
            <div key={teacher.id} className="bg-white rounded-2xl p-6 shadow-sm border border-[#e2e8f0] hover:border-[#c9952a]/30 hover:shadow-lg transition-all duration-300">
              <div className="flex flex-col items-center text-center">
                <img
                  src={teacher.user?.foto_perfil || 'https://ui-avatars.com/api/?name=' + teacher.user?.nombre + '&background=0f2d56&color=c9952a'}
                  alt={teacher.user?.nombre}
                  className="w-20 h-20 rounded-full mx-auto mb-4 object-cover ring-2 ring-[#e2e8f0]"
                />
                <h3 className="text-lg font-semibold text-[#0f2d56]">{teacher.user?.nombre}</h3>
                <span className="inline-block mt-1 px-3 py-1 rounded-full text-xs font-semibold bg-[#c9952a]/10 text-[#c9952a]">
                  {teacher.especialidad}
                </span>
                <p className="text-[#64748b] mt-3 text-sm line-clamp-2">{teacher.descripcion}</p>
              </div>
            </div>
          ))}
          {teachers.length === 0 && (
            <div className="col-span-full text-center py-16 text-[#94a3b8] text-sm bg-white rounded-2xl border border-[#e2e8f0]">
              No hay profesores registrados
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Teachers;