import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import { getSession, clearSession } from '../utils/auth';
import { getReservations, createReservation, updateReservation, deleteReservation } from '../services/api';
import ReservationCard from '../components/ReservationCard';
import ReservationForm from '../components/ReservationForm';
import FilterBar from '../components/FilterBar';
import Spinner from '../components/Spinner';

export default function Panel() {
  const session = getSession();
  const navigate = useNavigate();
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [filter, setFilter] = useState('Todos');
  const [modal, setModal] = useState(null);

  const fetchAll = async () => {
    setLoading(true);
    try {
      const { data } = await getReservations();
      setReservations(data);
    } catch {
      Swal.fire({ title: 'Error', text: 'No se pudo conectar con la API.', icon: 'error',
        background: '#18181b', color: '#fff' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchAll(); }, []);

  const handleLogout = () => { clearSession(); navigate('/login'); };

  const handleCreate = async (form) => {
    setSaving(true);
    try {
      await createReservation(form);
      setModal(null);
      await fetchAll();
      Swal.fire({ icon: 'success', title: '¡Reserva creada!', timer: 1500,
        showConfirmButton: false, background: '#18181b', color: '#fff' });
    } catch {
      Swal.fire({ title: 'Error', text: 'No se pudo crear la reserva.', icon: 'error',
        background: '#18181b', color: '#fff' });
    } finally { setSaving(false); }
  };

  const handleEdit = async (form) => {
    setSaving(true);
    try {
      await updateReservation(modal.id, form);
      setModal(null);
      await fetchAll();
      Swal.fire({ icon: 'success', title: '¡Reserva actualizada!', timer: 1500,
        showConfirmButton: false, background: '#18181b', color: '#fff' });
    } catch {
      Swal.fire({ title: 'Error', text: 'No se pudo actualizar.', icon: 'error',
        background: '#18181b', color: '#fff' });
    } finally { setSaving(false); }
  };

  const handleFinish = async (res) => {
    await updateReservation(res.id, { ...res, estado: 'Finalizada' });
    fetchAll();
  };

  const handleDelete = async (res) => {
    const result = await Swal.fire({
      title: '¿Cancelar reserva?',
      text: `¿Estás seguro de cancelar la reserva de ${res.nombreCliente}?`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#f59e0b',
      cancelButtonColor: '#3f3f46',
      confirmButtonText: 'Sí, cancelar',
      cancelButtonText: 'No',
      background: '#18181b',
      color: '#fff',
    });
    if (!result.isConfirmed) return;
    try {
      await deleteReservation(res.id);
      await fetchAll();
      Swal.fire({ icon: 'success', title: 'Reserva cancelada', timer: 1500,
        showConfirmButton: false, background: '#18181b', color: '#fff' });
    } catch {
      Swal.fire({ title: 'Error', text: 'No se pudo eliminar.', icon: 'error',
        background: '#18181b', color: '#fff' });
    }
  };

  const filtered = filter === 'Todos'
    ? reservations
    : reservations.filter((r) => r.estado === filter);

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      <header className="border-b border-zinc-800 bg-zinc-900/80 backdrop-blur sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-bold text-amber-400 tracking-tight">TABLE·TRACK</h1>
            <p className="text-xs text-zinc-400 mt-0.5">
              <span className="text-white font-medium">{session?.nombre}</span>
              {' · '}Turno <span className="text-amber-400">{session?.turno}</span>
            </p>
          </div>
          <button onClick={handleLogout}
            className="text-xs px-4 py-2 rounded-lg border border-zinc-700 hover:border-red-500
                       hover:text-red-400 text-zinc-400 transition-colors">
            Cerrar sesión
          </button>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <FilterBar active={filter} onChange={setFilter} />
          <button onClick={() => setModal('create')}
            className="shrink-0 bg-amber-400 hover:bg-amber-300 text-zinc-950 font-bold px-5 py-2.5
                       rounded-lg transition-colors text-sm uppercase tracking-widest">
            + Nueva reserva
          </button>
        </div>

        {loading ? (
          <Spinner />
        ) : filtered.length === 0 ? (
          <div className="text-center py-20 text-zinc-600">
            <p className="text-5xl mb-4">🍽️</p>
            <p className="text-lg">No hay reservas{filter !== 'Todos' ? ` con estado "${filter}"` : ''}.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((r) => (
              <ReservationCard key={r.id} res={r}
                onEdit={(res) => setModal(res)}
                onFinish={handleFinish}
                onDelete={handleDelete} />
            ))}
          </div>
        )}
      </main>

      {modal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={(e) => e.target === e.currentTarget && setModal(null)}>
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 w-full max-w-md shadow-2xl">
            <h2 className="text-white font-bold text-lg mb-5">
              {modal === 'create' ? 'Nueva reserva' : `Editar — ${modal.nombreCliente}`}
            </h2>
            <ReservationForm
              initial={modal === 'create' ? undefined : modal}
              onSubmit={modal === 'create' ? handleCreate : handleEdit}
              onCancel={() => setModal(null)}
              loading={saving} />
          </div>
        </div>
      )}
    </div>
  );
}