import { useEffect, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import type { Catalogo, Entrenamiento, Intensidad, NuevoEntrenamiento } from "../tipos/tipos";

interface Props {
  catalogo: Catalogo;
  inicial?: Entrenamiento;
  onGuardar: (datos: NuevoEntrenamiento) => void;
  onCancelar: () => void;
}

type ValoresFormulario = {
  dia: string;
  enfoque: string;
  ejercicio: string;
  series: string;
  repeticiones: string;
  peso: string;
  intensidad: Intensidad;
  notas: string;
};

const valoresVacios: ValoresFormulario = {
  dia: "Lunes",
  enfoque: "Pecho",
  ejercicio: "Press de banca",
  series: "3",
  repeticiones: "12",
  peso: "0",
  intensidad: "Media",
  notas: "",
};

export function FormularioEntrenamiento({ catalogo, inicial, onGuardar, onCancelar }: Props) {
  const [valores, setValores] = useState<ValoresFormulario>(valoresVacios);

  useEffect(() => {
    if (inicial) {
      setValores({
        dia: inicial.dia,
        enfoque: inicial.enfoque,
        ejercicio: inicial.ejercicio,
        series: String(inicial.series),
        repeticiones: String(inicial.repeticiones),
        peso: String(inicial.peso),
        intensidad: inicial.intensidad,
        notas: inicial.notas,
      });
    } else {
      setValores(valoresVacios);
    }
  }, [inicial]);

  const ejercicios = valores.enfoque === "Cardio"
    ? catalogo.cardio
    : catalogo.fuerza[valores.enfoque] ?? [];

  function cambiarCampo(e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
    const { name, value } = e.target;
    setValores(actual => ({ ...actual, [name]: value }));
  }

  function cambiarEnfoque(e: ChangeEvent<HTMLSelectElement>) {
    const enfoque = e.target.value;
    const lista = enfoque === "Cardio" ? catalogo.cardio : catalogo.fuerza[enfoque] ?? [];
    setValores(actual => ({
      ...actual,
      enfoque,
      ejercicio: lista[0]?.nombre ?? "",
    }));
  }

  function guardar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!valores.ejercicio || Number(valores.series) < 1 || Number(valores.repeticiones) < 1 || Number(valores.peso) < 0) {
      alert("Comprueba los datos: series y repeticiones deben ser mayores que cero.");
      return;
    }

    onGuardar({
      dia: valores.dia,
      enfoque: valores.enfoque,
      ejercicio: valores.ejercicio,
      series: Number(valores.series),
      repeticiones: Number(valores.repeticiones),
      peso: Number(valores.peso),
      intensidad: valores.intensidad,
      notas: valores.notas.trim(),
    });

    if (!inicial) setValores(valoresVacios);
  }

  const campo = "w-full rounded border border-slate-500 bg-slate-900 px-3 py-2 text-texto";

  return (
    <form onSubmit={guardar} className="flex flex-col gap-4">
      <div className="grid grid-cols-1 gap-3 md:grid-cols-4">
        <label className="flex flex-col gap-1">
          Día
          <select className={campo} name="dia" value={valores.dia} onChange={cambiarCampo}>
            {catalogo.dias.map(dia => <option key={dia}>{dia}</option>)}
          </select>
        </label>

        <label className="flex flex-col gap-1">
          Grupo muscular
          <select className={campo} name="enfoque" value={valores.enfoque} onChange={cambiarEnfoque}>
            {catalogo.enfoques.filter(x => x !== "Descanso" && x !== "Cuerpo completo").map(enfoque => (
              <option key={enfoque}>{enfoque}</option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-1 md:col-span-2">
          Ejercicio
          <select className={campo} name="ejercicio" value={valores.ejercicio} onChange={cambiarCampo} required>
            {ejercicios.map(ejercicio => <option key={ejercicio.nombre}>{ejercicio.nombre}</option>)}
          </select>
        </label>

        <label className="flex flex-col gap-1">
          Series
          <input className={campo} type="number" min="1" name="series" value={valores.series} onChange={cambiarCampo} required />
        </label>

        <label className="flex flex-col gap-1">
          Repeticiones
          <input className={campo} type="number" min="1" name="repeticiones" value={valores.repeticiones} onChange={cambiarCampo} required />
        </label>

        <label className="flex flex-col gap-1">
          Peso (kg)
          <input className={campo} type="number" min="0" step="0.5" name="peso" value={valores.peso} onChange={cambiarCampo} required />
        </label>

        <label className="flex flex-col gap-1">
          Intensidad
          <select className={campo} name="intensidad" value={valores.intensidad} onChange={cambiarCampo}>
            <option>Baja</option>
            <option>Media</option>
            <option>Alta</option>
          </select>
        </label>
      </div>

      <label className="flex flex-col gap-1">
        Notas
        <textarea className={campo} name="notas" rows={2} value={valores.notas} onChange={cambiarCampo} placeholder="Observaciones del entrenamiento" />
      </label>

      <div className="flex flex-wrap gap-2">
        <button className="rounded bg-acento px-4 py-2 font-semibold text-slate-950" type="submit">
          {inicial ? "Guardar cambios" : "Añadir entrenamiento"}
        </button>
        {inicial && (
          <button className="rounded border border-slate-400 px-4 py-2" type="button" onClick={onCancelar}>
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
}
