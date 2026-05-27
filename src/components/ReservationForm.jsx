import { useState } from 'react';

const EMPTY = { nombreCliente: '', fechaHora: '', cantidadPersonas: '', estado: 'En Espera' };

export default function ReservationForm({ initial = EMPTY, onSubmit, onCancel, loading }) {
  const [form, setForm] = useState(initial);
  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    if (!form.nombreCliente.trim() || !form.cantidadPersonas) return;
    onSubmit({ ...form, cantidadPersonas: Number(form.cantidadPersonas) });
  };

  return (
    <form onSubmit={submit} className="space-y-4">
      <div>
        <label className="block text-zinc-300 text-sm font-medium mb-1">Cliente</label>
        <input name="nombreCliente" value={form.nombreCliente} onChange={handle} required
          className="input-field" placeholder="Nombre del cliente" />
      </div>
      <div>
        <label className="block text-zinc-300 text-sm font-medium mb-1">Fecha y hora</label>
        <input name="fechaHora" type="datetime-local" value={form.fechaHora} onChange={handle} required
          className="input-field" />
      </div>
      <div>
        <label className="block text-zinc-300 text-sm font-medium mb-1">Personas</label>
        <input name="cantidadPersonas" type="number" min="1" value={form.cantidadPersonas}
          onChange={handle} required className="input-field" placeholder="Nº de comensales" />
      </div>
      <div>
        <label className="block text-zinc-300 text-sm font-medium mb-1">Estado</label>
        <select name="estado" value={form.estado} onChange={handle} className="input-field">
          <option>En Espera</option>
          <option>Confirmada</option>
          <option>Finalizada</option>
        </select>
      </div>
      <div className="flex gap-3 pt-2">
        <button type="submit" disabled={loading}
          className="flex-1 bg-amber-400 hover:bg-amber-300 text-zinc-950 font-bold py-2.5 rounded-lg
                     transition-colors disabled:opacity-50 text-sm uppercase tracking-widest">
          {loading ? 'Guardando...' : 'Guardar'}
        </button>
        <button type="button" onClick={onCancel}
          className="flex-1 bg-zinc-700 hover:bg-zinc-600 text-white py-2.5 rounded-lg transition-colors text-sm">
          Cancelar
        </button>
      </div>
    </form>
  );
}