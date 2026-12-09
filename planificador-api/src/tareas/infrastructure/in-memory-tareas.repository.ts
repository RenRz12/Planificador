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

  async buscarPorId(id: string): Promise<Tarea | undefined> {
    for (const tarea of this.tareas) {
      if (tarea.id === id) {
        return tarea;
      }
    }
  }
  
  async eliminar(id: string): Promise<Tarea | undefined> {
    for (let i = 0; i < this.tareas.length; i++) {
      if (this.tareas[i].id === id) {
        const tarea = this.tareas[i]
        this.tareas.splice(i, 1);
        return tarea;
      }
    }
  }
}