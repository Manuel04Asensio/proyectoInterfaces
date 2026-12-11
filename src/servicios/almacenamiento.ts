import datosIniciales from "../datos/entrenamientos.json";
import type { Entrenamiento } from "../tipos/tipos";

const CLAVE = "gestor-gimnasio-entrenamientos";

export function cargarEntrenamientos(): Entrenamiento[] {
  const guardados = localStorage.getItem(CLAVE);

  if (guardados) {
    try {
      return JSON.parse(guardados) as Entrenamiento[];
    } catch {
      localStorage.removeItem(CLAVE);
    }
  }

  return datosIniciales.entrenamientos as unknown as Entrenamiento[];
}

export function guardarEntrenamientos(entrenamientos: Entrenamiento[]) {
  localStorage.setItem(CLAVE, JSON.stringify(entrenamientos));
}
