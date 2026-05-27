const ESTADOS = ['Todos', 'Confirmada', 'En Espera', 'Finalizada'];

export default function FilterBar({ active, onChange }) {
  return (
    <div className="flex flex-wrap gap-2">
      {ESTADOS.map((e) => (
        <button
          key={e}
          onClick={() => onChange(e)}
          className={`px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-colors
            ${active === e
              ? 'bg-amber-400 text-zinc-950'
              : 'bg-zinc-800 text-zinc-400 hover:bg-zinc-700'}`}
        >
          {e}
        </button>
      ))}
    </div>
  );
}