import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';

function Dashboard() {
    const [stats, setStats] = useState({
        totalBookings: 0,
        upcomingClasses: 0,
        completedClasses: 0,
    });

    const fetchStats = async () => {
        try {
            const response = await api.get('/bookings');
            const bookings = response.data;
            const now = new Date();
            
            const upcoming = bookings.filter(b => 
                b.estado === 'confirmada' && new Date(`${b.fecha}T${b.hora}`) > now
            ).length;
            
            const completed = bookings.filter(b => b.estado === 'finalizada').length;

            setStats({
                totalBookings: bookings.length,
                upcomingClasses: upcoming,
                completedClasses: completed,
            });
        } catch (error) {
            console.error('Error fetching stats:', error);
        }
    };

    useEffect(() => {
        fetchStats();
    }, []);

  return (
    <div className="min-h-screen" style={{ background: '#f8f9fc' }}>
      <div className="px-8 pt-10">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-[#0f2d56] font-display tracking-tight">Mi Dashboard</h1>
          <p className="text-[#64748b] text-sm font-light mt-1">Resumen de tu actividad en la plataforma</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-10">
          {[
            { label: 'Total Reservas', value: stats.totalBookings, icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2' },
            { label: 'Próximas Clases', value: stats.upcomingClasses, icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z', primary: true },
            { label: 'Clases Finalizadas', value: stats.completedClasses, icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z' },
          ].map((stat) => (
            <div key={stat.label} className="bg-white rounded-2xl p-6 border border-[#e2e8f0] hover:border-[#c9952a]/30 hover:shadow-lg transition-all duration-300">
              <div className="flex items-center gap-3 mb-4">
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${stat.primary ? 'bg-[#c9952a]/10' : 'bg-[#0f2d56]/5'}`}>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24" style={{ color: stat.primary ? '#c9952a' : '#0f2d56' }}>
                    <path d={stat.icon} />
                  </svg>
                </div>
                <p className="text-sm text-[#64748b] font-medium">{stat.label}</p>
              </div>
              <p className="text-4xl font-bold text-[#0f2d56] font-display">{stat.value}</p>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <Link to="/booking" className="group bg-[#0f2d56] rounded-2xl p-6 shadow-lg hover:bg-[#1a4a7a] transition-all duration-300">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#c9952a] flex items-center justify-center text-white shadow-lg">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                  <path d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-white font-display">Agendar Mentoría</h3>
                <p className="text-white/60 text-sm mt-0.5">Reserva una clase con uno de nuestros profesores</p>
              </div>
            </div>
            <div className="mt-4 flex items-center text-[#c9952a] text-sm font-semibold">
              Agendar ahora
              <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </div>
          </Link>

          <Link to="/my-classes" className="group bg-white rounded-2xl p-6 border border-[#e2e8f0] hover:border-[#c9952a]/30 hover:shadow-lg transition-all duration-300">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#0f2d56]/5 text-[#0f2d56] flex items-center justify-center">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                  <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-[#0f2d56] font-display">Mis Clases</h3>
                <p className="text-[#64748b] text-sm mt-0.5">Ver historial y próximas sesiones</p>
              </div>
            </div>
            <div className="mt-4 flex items-center text-[#0f2d56] text-sm font-semibold group-hover:text-[#1a4a7a] transition-colors">
              Ver clases
              <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
