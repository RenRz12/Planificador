import { Tarea } from "./tarea";

export interface TareasRepository {
  guardar(tarea: Tarea): Promise<void>;
  listar(): Promise<Tarea[]>;
  buscarPorId(id: string): Promise<Tarea | undefined>;
  eliminar(id: string): Promise<Tarea | undefined>;
}

export const TAREAS_REPOSITORY = Symbol("TAREAS_REPOSITORY");