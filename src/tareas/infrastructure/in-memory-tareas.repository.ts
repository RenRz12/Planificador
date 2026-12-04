import { Injectable } from "@nestjs/common";
import { Tarea } from "../domain/tarea";
import { TareasRepository } from "../domain/tareas.repository";

@Injectable()
export class InMemoryTareasRepository
  implements TareasRepository {

  private readonly tareas: Tarea[] = [];

  async guardar(tarea: Tarea): Promise<void> {
    this.tareas.push(tarea);
  }

  async listar(): Promise<Tarea[]> {
    return [...this.tareas];
  }
}