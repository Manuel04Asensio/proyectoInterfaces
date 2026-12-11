import { useEffect, useMemo, useState } from "react";
import type { Catalogo, Entrenamiento, NuevoEntrenamiento } from "../tipos/tipos";
import { cargarEntrenamientos, guardarEntrenamientos } from "../servicios/almacenamiento";
import { FormularioEntrenamiento } from "./FormularioEntrenamiento";
import { FiltrosEntrenamiento } from "./FiltrosEntrenamiento";
import { TablaEntrenamientos } from "./TablaEntrenamientos";

interface Props {
  catalogo: Catalogo;
}

export function GestorEntrenamientos({ catalogo }: Props) {
  const [entrenamientos, setEntrenamientos] = useState<Entrenamiento[]>(cargarEntrenamientos);
  const [enEdicion, setEnEdicion] = useState<number | null>(null);
  const [busqueda, setBusqueda] = useState("");
  const [dia, setDia] = useState("");
  const [enfoque, setEnfoque] = useState("");

  useEffect(() => {
    guardarEntrenamientos(entrenamientos);
  }, [entrenamientos]);

  const entrenamientoEditar = entrenamientos.find(e => e.id === enEdicion);

  const filtrados = useMemo(() => {
    return entrenamientos.filter(e => {
      const coincideTexto = e.ejercicio.toLowerCase().includes(busqueda.toLowerCase());
      const coincideDia = dia === "" || e.dia === dia;
      const coincideEnfoque = enfoque === "" || e.enfoque === enfoque;
      return coincideTexto && coincideDia && coincideEnfoque;
    });
  }, [entrenamientos, busqueda, dia, enfoque]);

  function anadir(datos: NuevoEntrenamiento) {
    const nuevo: Entrenamiento = { ...datos, id: Date.now() };
    setEntrenamientos(actuales => [...actuales, nuevo]);
  }

  function editar(datos: NuevoEntrenamiento) {
    setEntrenamientos(actuales =>
      actuales.map(e => e.id === enEdicion ? { ...datos, id: e.id } : e),
    );
    setEnEdicion(null);
  }

  function borrar(id: number) {
    const confirmar = window.confirm("¿Seguro que quieres borrar este entrenamiento?");
    if (!confirmar) return;
    setEntrenamientos(actuales => actuales.filter(e => e.id !== id));
    if (enEdicion === id) setEnEdicion(null);
  }

  function exportarJSON() {
    const contenido = JSON.stringify({ entrenamientos }, null, 2);
    const archivo = new Blob([contenido], { type: "application/json" });
    const url = URL.createObjectURL(archivo);
    const enlace = document.createElement("a");
    enlace.href = url;
    enlace.download = "entrenamientos.json";
    enlace.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="flex flex-col gap-6">
      <section className="rounded-lg bg-tarjeta p-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl font-semibold">{entrenamientoEditar ? "Editar entrenamiento" : "Añadir entrenamiento"}</h2>
          <span className="text-sm text-slate-300">Los campos se mantienen en la misma posición.</span>
        </div>
        <FormularioEntrenamiento
          key={enEdicion ?? "nuevo"}
          catalogo={catalogo}
          inicial={entrenamientoEditar}
          onGuardar={entrenamientoEditar ? editar : anadir}
          onCancelar={() => setEnEdicion(null)}
        />
      </section>

      <section className="rounded-lg bg-tarjeta p-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-semibold">Entrenamientos registrados</h2>
            <p className="text-sm text-slate-300">Total: {entrenamientos.length}</p>
          </div>
          <button className="rounded border border-acento px-3 py-2 text-acento" onClick={exportarJSON}>
            Exportar JSON
          </button>
        </div>
        <FiltrosEntrenamiento
          busqueda={busqueda}
          dia={dia}
          enfoque={enfoque}
          dias={catalogo.dias}
          enfoques={catalogo.enfoques}
          onBusqueda={setBusqueda}
          onDia={setDia}
          onEnfoque={setEnfoque}
        />
        <div className="mt-4">
          <TablaEntrenamientos
            entrenamientos={filtrados}
            onEditar={setEnEdicion}
            onBorrar={borrar}
          />
        </div>
      </section>
    </div>
  );
}
