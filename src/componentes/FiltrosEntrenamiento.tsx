interface Props {
  busqueda: string;
  dia: string;
  enfoque: string;
  dias: string[];
  enfoques: string[];
  onBusqueda: (valor: string) => void;
  onDia: (valor: string) => void;
  onEnfoque: (valor: string) => void;
}

export function FiltrosEntrenamiento(props: Props) {
  const campo = "rounded border border-slate-500 bg-slate-900 px-3 py-2 text-texto";

  return (
    <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
      <input
        className={campo}
        value={props.busqueda}
        onChange={e => props.onBusqueda(e.target.value)}
        placeholder="Buscar por ejercicio..."
        aria-label="Buscar por ejercicio"
      />
      <select className={campo} value={props.dia} onChange={e => props.onDia(e.target.value)} aria-label="Filtrar por día">
        <option value="">Todos los días</option>
        {props.dias.map(dia => <option key={dia}>{dia}</option>)}
      </select>
      <select className={campo} value={props.enfoque} onChange={e => props.onEnfoque(e.target.value)} aria-label="Filtrar por grupo muscular">
        <option value="">Todos los grupos</option>
        {props.enfoques.map(enfoque => <option key={enfoque}>{enfoque}</option>)}
      </select>
    </div>
  );
}
