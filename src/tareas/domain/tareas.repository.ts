import { Tarea } from "./tarea";

export interface TareasRepository {
  guardar(tarea: Tarea): Promise<void>;
  listar(): Promise<Tarea[]>;
}

export const TAREAS_REPOSITORY = Symbol("TAREAS_REPOSITORY");