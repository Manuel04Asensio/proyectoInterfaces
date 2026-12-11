import catalogoDatos from "./datos/catalogo.json";
import type { Catalogo } from "./tipos/tipos";
import { GestorEntrenamientos } from "./componentes/GestorEntrenamientos";

const catalogo = catalogoDatos as Catalogo;

export default function App() {
  return (
    <main className="min-h-screen bg-fondo p-4 text-texto md:p-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-6">
        <header className="border-b border-slate-600 pb-4">
          <h1 className="text-3xl font-bold">Gestor de entrenamientos</h1>
          <p className="mt-2 text-slate-300">Organiza y consulta tus sesiones de gimnasio.</p>
        </header>
        <GestorEntrenamientos catalogo={catalogo} />
        <footer className="text-sm text-slate-400">
          Los cambios se guardan automáticamente en este navegador.
        </footer>
      </div>
    </main>
  );
}
