import type { Entrenamiento } from "../tipos/tipos";

interface Props {
  entrenamiento: Entrenamiento;
  indice: number;
  onEditar: (id: number) => void;
  onBorrar: (id: number) => void;
}

export function FilaEntrenamiento({ entrenamiento, indice, onEditar, onBorrar }: Props) {
  return (
    <tr className="border-t border-slate-600">
      <td className="px-3 py-2">{indice + 1}</td>
      <td className="px-3 py-2">{entrenamiento.dia}</td>
      <td className="px-3 py-2">{entrenamiento.enfoque}</td>
      <td className="px-3 py-2 font-medium">{entrenamiento.ejercicio}</td>
      <td className="px-3 py-2">{entrenamiento.series} × {entrenamiento.repeticiones}</td>
      <td className="px-3 py-2">{entrenamiento.peso} kg</td>
      <td className="px-3 py-2">{entrenamiento.intensidad}</td>
      <td className="px-3 py-2">
        <div className="flex flex-wrap gap-2">
          <button className="rounded border border-slate-400 px-3 py-1" onClick={() => onEditar(entrenamiento.id)}>Editar</button>
          <button className="rounded border border-red-400 px-3 py-1 text-red-300" onClick={() => onBorrar(entrenamiento.id)}>Borrar</button>
        </div>
      </td>
    </tr>
  );
}
