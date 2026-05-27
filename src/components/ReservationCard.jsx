const STATUS_STYLES = {
  Confirmada:  'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
  'En Espera': 'bg-amber-500/20  text-amber-400  border-amber-500/30',
  Finalizada:  'bg-zinc-600/30   text-zinc-400   border-zinc-600/30',
};

export default function ReservationCard({ res, onEdit, onFinish, onDelete }) {
  const fecha = res.fechaHora
    ? new Date(res.fechaHora).toLocaleString('es-CO', { dateStyle: 'medium', timeStyle: 'short' })
    : '—';

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 flex flex-col gap-3 hover:border-zinc-700 transition-colors">
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="text-white font-semibold text-base leading-tight">{res.nombreCliente}</p>
          <p className="text-zinc-400 text-xs mt-0.5">{fecha}</p>
        </div>
        <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border shrink-0 ${STATUS_STYLES[res.estado]}`}>
          {res.estado}
        </span>
      </div>

      <p className="text-zinc-400 text-sm">
        👥 <span className="text-white font-medium">{res.cantidadPersonas}</span> personas
      </p>

      <div className="flex flex-wrap gap-2 pt-1 border-t border-zinc-800">
        <button onClick={() => onEdit(res)}
          className="text-xs px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 transition-colors">
          Editar
        </button>
        {res.estado !== 'Finalizada' && (
          <button onClick={() => onFinish(res)}
            className="text-xs px-3 py-1.5 rounded-lg bg-emerald-900/40 hover:bg-emerald-900/70 text-emerald-400 transition-colors">
            Finalizar
          </button>
        )}
        <button onClick={() => onDelete(res)}
          className="text-xs px-3 py-1.5 rounded-lg bg-red-900/40 hover:bg-red-900/70 text-red-400 transition-colors ml-auto">
          Cancelar
        </button>
      </div>
    </div>
  );
}