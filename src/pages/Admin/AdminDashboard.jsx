import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';

function AdminDashboard() {
  const [stats, setStats] = useState({ users: 0, teachers: 0, bookings: 0 });
  const [loading, setLoading] = useState(true);

  const fetchStats = async () => {
    try {
      const [usersRes, teachersRes, bookingsRes] = await Promise.all([
        api.get('/users'),
        api.get('/teachers'),
        api.get('/bookings'),
      ]);
      setStats({
        users: usersRes.data?.length || 0,
        teachers: teachersRes.data?.length || 0,
        bookings: bookingsRes.data?.length || 0,
      });
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchStats(); }, []);

  return (
    <div className="min-h-screen" style={{ background: '#f8f9fc', fontFamily: "'DM Sans', sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=DM+Sans:wght@300;400;500;600;700&display=swap');
        .font-display { font-family: 'Playfair Display', Georgia, serif; }
        .admin-header {
          background: linear-gradient(135deg, #0f2d56 0%, #1a4a7a 100%);
          position: relative;
          overflow: hidden;
        }
        .admin-header::before {
          content: '';
          position: absolute;
          top: -60px;
          right: -60px;
          width: 320px;
          height: 320px;
          border-radius: 50%;
          background: rgba(201,149,42,0.08);
          pointer-events: none;
        }
        .stat-card {
          background: #fff;
          border: 1px solid #e2e8f0;
          transition: all 0.3s ease;
        }
        .stat-card:hover {
          border-color: #c9952a;
          box-shadow: 0 12px 40px rgba(15,45,86,0.08);
          transform: translateY(-2px);
        }
        .action-card {
          background: #fff;
          border: 1px solid #e2e8f0;
          transition: all 0.25s ease;
        }
        .action-card:hover {
          border-color: #c9952a;
          box-shadow: 0 10px 30px rgba(15,45,86,0.06);
        }
      `}</style>

      <div className="admin-header px-8 py-12">
        <div className="max-w-6xl mx-auto relative">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-1 h-8 bg-gradient-to-b from-[#e8a82e] to-[#c9952a] rounded-full" />
            <span className="text-[#e8a82e] text-xs font-semibold tracking-widest uppercase">Panel</span>
          </div>
          <h1 className="text-4xl font-bold text-white font-display mb-2">Panel Administrativo</h1>
          <p className="text-white/60 font-light max-w-xl">Gestiona usuarios, profesores y reservas de la plataforma</p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-8 py-10">
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="w-10 h-10 border-2 border-[#c9952a] border-t-transparent rounded-full animate-spin" />
          </div>
        ) : (
          <>
            <div className="grid md:grid-cols-3 gap-6 mb-10">
              {[
                { label: 'Usuarios Totales', value: stats.users, icon: 'M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z', primary: false },
                { label: 'Profesores', value: stats.teachers, icon: 'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z', primary: true },
                { label: 'Reservas', value: stats.bookings, icon: 'M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z', primary: false },
              ].map((stat) => (
                <div key={stat.label} className="stat-card rounded-2xl p-6 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-24 h-24 rounded-bl-full opacity-50" style={{ background: stat.primary ? 'linear-gradient(135deg, #c9952a15 0%, transparent 70%)' : 'linear-gradient(135deg, #0f2d5608 0%, transparent 70%)' }} />
                  <div className="relative flex items-start justify-between mb-4">
                    <div className={`w-14 h-14 rounded-xl flex items-center justify-center ${stat.primary ? 'bg-[#c9952a]/10' : 'bg-[#0f2d56]/5'}`}>
                      <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" style={{ color: stat.primary ? '#c9952a' : '#0f2d56' }}>
                        <path d={stat.icon} />
                      </svg>
                    </div>
                  </div>
                  <p className="text-sm text-[#64748b] font-medium mb-1">{stat.label}</p>
                  <p className="text-5xl font-bold font-display" style={{ color: '#0f2d56' }}>{stat.value}</p>
                </div>
              ))}
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <Link to="/admin/users" className="action-card rounded-2xl p-6 group">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-[#c9952a] flex items-center justify-center text-white shadow-lg">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                      <path d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-[#0f2d56] font-display">Gestión de Usuarios</h3>
                    <p className="text-sm text-[#64748b] mt-0.5">Administrar cuentas, roles y permisos</p>
                  </div>
                </div>
                <div className="flex items-center text-[#c9952a] text-sm font-semibold">
                  Ver usuarios
                  <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </div>
              </Link>

              <Link to="/admin/teachers" className="action-card rounded-2xl p-6 group">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-[#0f2d56] flex items-center justify-center text-[#e8a82e] shadow-lg">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                      <path d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-[#0f2d56] font-display">Gestión de Profesores</h3>
                    <p className="text-sm text-[#64748b] mt-0.5">Ver y administrar el equipo docente</p>
                  </div>
                </div>
                <div className="flex items-center text-[#0f2d56] text-sm font-semibold">
                  Ver profesores
                  <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </div>
              </Link>

              <Link to="/admin/bookings" className="action-card rounded-2xl p-6 group">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-[#0f2d56] flex items-center justify-center text-[#e8a82e] shadow-lg">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                      <path d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-[#0f2d56] font-display">Gestión de Reservas</h3>
                    <p className="text-sm text-[#64748b] mt-0.5">Ver y administrar todas las clases</p>
                  </div>
                </div>
                <div className="flex items-center text-[#0f2d56] text-sm font-semibold">
                  Ver reservas
                  <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </div>
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default AdminDashboard;
