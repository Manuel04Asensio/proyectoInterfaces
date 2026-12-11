import type { Entrenamiento } from "../tipos/tipos";
import { FilaEntrenamiento } from "./FilaEntrenamiento";

interface Props {
  entrenamientos: Entrenamiento[];
  onEditar: (id: number) => void;
  onBorrar: (id: number) => void;
}

export function TablaEntrenamientos({ entrenamientos, onEditar, onBorrar }: Props) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-left text-sm">
        <thead className="bg-slate-900 text-texto">
          <tr>
            <th className="px-3 py-3">#</th>
            <th className="px-3 py-3">Día</th>
            <th className="px-3 py-3">Grupo</th>
            <th className="px-3 py-3">Ejercicio</th>
            <th className="px-3 py-3">Series × reps</th>
            <th className="px-3 py-3">Peso</th>
            <th className="px-3 py-3">Intensidad</th>
            <th className="px-3 py-3">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {entrenamientos.map((entrenamiento, indice) => (
            <FilaEntrenamiento
              key={entrenamiento.id}
              entrenamiento={entrenamiento}
              indice={indice}
              onEditar={onEditar}
              onBorrar={onBorrar}
            />
          ))}
        </tbody>
      </table>
      {entrenamientos.length === 0 && <p className="p-4 text-center">No hay entrenamientos que coincidan con la búsqueda.</p>}
    </div>
  );
}
