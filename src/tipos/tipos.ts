export type Intensidad = "Baja" | "Media" | "Alta";

export interface Entrenamiento {
  id: number;
  dia: string;
  enfoque: string;
  ejercicio: string;
  series: number;
  repeticiones: number;
  peso: number;
  intensidad: Intensidad;
  notas: string;
}

export type NuevoEntrenamiento = Omit<Entrenamiento, "id">;

export interface EjercicioCatalogo {
  nombre: string;
  met: number;
}

export interface Catalogo {
  dias: string[];
  enfoques: string[];
  segundosPorRepeticion: number;
  intensidad: Record<Intensidad, number>;
  fuerza: Record<string, EjercicioCatalogo[]>;
  cardio: EjercicioCatalogo[];
}
