import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { saveSession, getSession } from '../utils/auth';

export default function Login() {
  const [nombre, setNombre] = useState('');
  const [turno, setTurno] = useState('Mañana');
  const navigate = useNavigate();

  useEffect(() => {
    if (getSession()) navigate('/panel');
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!nombre.trim()) return;
    saveSession({ nombre, turno });
    navigate('/panel');
  };

  return (
    <div className="min-h-screen bg-zinc-950 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-zinc-900 rounded-2xl p-8 shadow-2xl border border-zinc-800">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-amber-400 tracking-tight">TABLE·TRACK</h1>
          <p className="text-zinc-400 mt-2 text-sm">Sistema de gestión de reservas</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-zinc-300 text-sm font-medium mb-1">Nombre completo</label>
            <input type="text" value={nombre} onChange={(e) => setNombre(e.target.value)}
              placeholder="Ej: María García" required className="input-field" />
          </div>
          <div>
            <label className="block text-zinc-300 text-sm font-medium mb-1">Turno</label>
            <select value={turno} onChange={(e) => setTurno(e.target.value)} className="input-field">
              <option>Mañana</option>
              <option>Tarde</option>
              <option>Noche</option>
            </select>
          </div>
          <button type="submit"
            className="w-full bg-amber-400 hover:bg-amber-300 text-zinc-950 font-bold
                       py-3 rounded-lg transition-colors text-sm uppercase tracking-widest">
            Iniciar turno
          </button>
        </form>
      </div>
    </div>
  );
}