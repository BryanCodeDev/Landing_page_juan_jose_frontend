import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import api from '../../services/api';
import useAuthStore from '../../store/authStore';
import Sidebar from '../../components/layout/Sidebar';

function Booking() {
    const { register, handleSubmit, formState: { errors } } = useForm();
    const navigate = useNavigate();
    const [teachers, setTeachers] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        api.get('/teachers').then(r => setTeachers(r.data)).catch(console.error);
    }, []);

    const onSubmit = async (data) => {
        setLoading(true);
        try {
            await api.post('/bookings', data);
            navigate('/my-classes');
        } catch (error) {
            alert(error.response?.data?.message || 'Error al agendar clase');
        } finally {
            setLoading(false);
        }
    };

  return (
    <div className="min-h-screen" style={{ background: '#f8f9fc' }}>
      <div className="px-8 pt-10">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-[#0f2d56] font-display tracking-tight">Agendar Mentoría</h1>
          <p className="text-[#64748b] text-sm font-light mt-1">Reserva una clase con uno de nuestros profesores</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="bg-white rounded-2xl shadow-sm border border-[#e2e8f0] p-8 max-w-3xl">
          <div className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-[#0f2d56] mb-2">Profesor</label>
              <select {...register('teacher_id', { required: true })} className="w-full px-4 py-3 rounded-xl border border-[#e2e8f0] bg-white text-[#0f2d56] focus:ring-2 focus:ring-[#c9952a]/30 focus:border-[#c9952a] transition-all">
                <option value="">Selecciona un profesor</option>
                {teachers.map(t => (
                  <option key={t.id} value={t.id}>{t.user?.nombre} - {t.especialidad}</option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-[#0f2d56] mb-2">Fecha</label>
                <input {...register('fecha', { required: true })} type="date" className="w-full px-4 py-3 rounded-xl border border-[#e2e8f0] bg-white text-[#0f2d56] focus:ring-2 focus:ring-[#c9952a]/30 focus:border-[#c9952a] transition-all" />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#0f2d56] mb-2">Hora</label>
                <input {...register('hora', { required: true })} type="time" className="w-full px-4 py-3 rounded-xl border border-[#e2e8f0] bg-white text-[#0f2d56] focus:ring-2 focus:ring-[#c9952a]/30 focus:border-[#c9952a] transition-all" />
              </div>
            </div>

            <button type="submit" disabled={loading} className="w-full py-3.5 bg-[#0f2d56] text-white rounded-xl font-semibold hover:bg-[#1a4a7a] transition-all shadow-md disabled:opacity-50 disabled:cursor-not-allowed">
              {loading ? 'Agendando...' : 'Agendar Clase'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Booking;
