import { useEffect, useState, useMemo } from 'react';
import api from '../../services/api';

const ESTADOS = ['todas', 'pendiente', 'confirmada', 'finalizada', 'cancelada'];

function AdminBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [estado, setEstado] = useState('todas');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const pageSize = 8;

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await api.get('/bookings');
        setBookings(res.data);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, []);

  const filtered = useMemo(() => {
    let list = bookings;
    if (estado !== 'todas') list = list.filter(b => b.estado === estado);
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(b =>
        [b.student?.nombre, b.teacher?.user?.nombre, b.fecha, b.hora]
          .filter(Boolean)
          .some(v => String(v).toLowerCase().includes(q))
      );
    }
    return list;
  }, [bookings, estado, search]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const pageData = filtered.slice((safePage - 1) * pageSize, safePage * pageSize);

  const refresh = async () => {
    setLoading(true);
    try {
      const res = await api.get('/bookings');
      setBookings(res.data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const updateEstado = async (id, nuevoEstado) => {
    try {
      await api.put(`/bookings/${id}`, { estado: nuevoEstado });
      await refresh();
    } catch (e) {
      alert(e.response?.data?.message || 'Error al actualizar');
    }
  };

  return (
    <div className="min-h-screen" style={{ background: '#f8f9fc' }}>
      <div className="px-8 pt-10">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-1.5 h-8 bg-gradient-to-b from-[#e8a82e] to-[#c9952a] rounded-full" />
          <div>
            <h1 className="text-3xl font-bold text-[#0f2d56] font-display tracking-tight">Gestión de Reservas</h1>
            <p className="text-[#64748b] text-sm font-light mt-0.5">Todas las clases de la plataforma</p>
          </div>
        </div>

        <div className="flex flex-col md:flex-row md:items-center gap-4 mb-6">
          <input
            value={search}
            onChange={e => { setSearch(e.target.value); setPage(1); }}
            placeholder="Buscar por estudiante, profesor o fecha..."
            className="flex-1 px-4 py-3 rounded-xl border border-[#e2e8f0] bg-white text-[#0f2d56] focus:ring-2 focus:ring-[#c9952a]/30 focus:border-[#c9952a] transition-all"
          />
          <select
            value={estado}
            onChange={e => { setEstado(e.target.value); setPage(1); }}
            className="px-4 py-3 rounded-xl border border-[#e2e8f0] bg-white text-[#0f2d56] focus:ring-2 focus:ring-[#c9952a]/30 focus:border-[#c9952a] transition-all"
          >
            {ESTADOS.map(e => <option key={e} value={e}>{e === 'todas' ? 'Todos los estados' : e}</option>)}
          </select>
        </div>

        {loading ? (
          <div className="flex justify-center py-20"><div className="w-8 h-8 border-2 border-[#c9952a] border-t-transparent rounded-full animate-spin" /></div>
        ) : (
          <div className="bg-white rounded-2xl shadow-sm border border-[#e2e8f0] overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-[#e2e8f0]" style={{ background: '#f8f9fc' }}>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-[#64748b] uppercase tracking-wider">Estudiante</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-[#64748b] uppercase tracking-wider">Profesor</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-[#64748b] uppercase tracking-wider">Fecha</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-[#64748b] uppercase tracking-wider">Hora</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-[#64748b] uppercase tracking-wider">Estado</th>
                    <th className="px-6 py-4 text-right text-xs font-semibold text-[#64748b] uppercase tracking-wider">Acciones</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e2e8f0]">
                  {pageData.map((b) => (
                    <tr key={b.id} className="hover:bg-[#f8f9fc]/80 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-full bg-[#c9952a]/10 text-[#c9952a] flex items-center justify-center text-xs font-bold uppercase">
                            {b.student?.nombre?.charAt(0)}
                          </div>
                          <span className="font-medium text-[#0f2d56]">{b.student?.nombre}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-[#64748b]">{b.teacher?.user?.nombre}</td>
                      <td className="px-6 py-4 text-sm text-[#64748b]">{b.fecha}</td>
                      <td className="px-6 py-4 text-sm text-[#64748b]">{b.hora}</td>
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold" style={{
                          background: b.estado === 'confirmada' ? '#dbeafe' : b.estado === 'pendiente' ? '#fef3c7' : b.estado === 'finalizada' ? '#d1fae5' : '#fee2e2',
                          color: b.estado === 'confirmada' ? '#1e40af' : b.estado === 'pendiente' ? '#92400e' : b.estado === 'finalizada' ? '#065f46' : '#991b1b',
                        }}>
                          <span className="w-1.5 h-1.5 rounded-full" style={{ background: b.estado === 'confirmada' ? '#3b82f6' : b.estado === 'pendiente' ? '#f59e0b' : b.estado === 'finalizada' ? '#10b981' : '#ef4444' }} />
                          {b.estado}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <select
                          value={b.estado}
                          onChange={e => updateEstado(b.id, e.target.value)}
                          className="px-3 py-2 rounded-lg border border-[#e2e8f0] bg-white text-xs font-semibold text-[#0f2d56] focus:ring-2 focus:ring-[#c9952a]/30 focus:border-[#c9952a]"
                        >
                          <option value="pendiente">Pendiente</option>
                          <option value="confirmada">Confirmada</option>
                          <option value="finalizada">Finalizada</option>
                          <option value="cancelada">Cancelar</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                  {pageData.length === 0 && (
                    <tr>
                      <td colSpan={6} className="px-6 py-12 text-center text-[#94a3b8] text-sm">No hay reservas registradas</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
            <div className="px-6 py-4 border-t border-[#e2e8f0] flex items-center justify-between text-xs text-[#64748b]">
              <span>Mostrando {filtered.length === 0 ? 0 : (safePage - 1) * pageSize + 1}-{Math.min(safePage * pageSize, filtered.length)} de {filtered.length}</span>
              <div className="flex gap-2">
                <button disabled={safePage <= 1} onClick={() => setPage(p => p - 1)} className="px-3 py-1.5 rounded-lg border border-[#e2e8f0] disabled:opacity-40">Anterior</button>
                <button disabled={safePage >= totalPages} onClick={() => setPage(p => p + 1)} className="px-3 py-1.5 rounded-lg border border-[#e2e8f0] disabled:opacity-40">Siguiente</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminBookings;
