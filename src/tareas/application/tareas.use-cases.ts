import { Inject, Injectable } from "@nestjs/common";
import { randomUUID } from "node:crypto";
import { Tarea } from "../domain/tarea";
import { TAREAS_REPOSITORY } from "../domain/tareas.repository";
import type { TareasRepository } from "../domain/tareas.repository";

@Injectable()
export class CrearTareaUseCase {
  constructor(
    @Inject(TAREAS_REPOSITORY)
    private readonly repository: TareasRepository,
  ) {}

  async ejecutar(titulo: string): Promise<Tarea> {
    const tarea = new Tarea(randomUUID(), titulo);

    await this.repository.guardar(tarea);

    return tarea;
  }
}

@Injectable()
export class ListarTareasUseCase {
  constructor(
    @Inject(TAREAS_REPOSITORY)
    private readonly repository: TareasRepository,
  ) {}

  ejecutar(): Promise<Tarea[]> {
    return this.repository.listar();
  }
}

@Injectable()
export class CompletarTareaUseCase {
  constructor(
    @Inject(TAREAS_REPOSITORY)
    private readonly repository: TareasRepository,
  ) {}

async ejecutar(id: string): Promise<Tarea | undefined> {
  const tarea = await this.repository.buscarPorId(id);

  if (tarea) {
    tarea.estado = "COMPLETADA";
  }

  return tarea;
  }
}

@Injectable()
export class EliminarTareaUseCase {
  constructor(
    @Inject(TAREAS_REPOSITORY)
    private readonly repository: TareasRepository
  ) {}

  async ejecutar(id: string): Promise<Tarea | undefined> {
    return this.repository.eliminar(id);
  }
}