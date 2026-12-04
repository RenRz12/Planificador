import { Controller, Get } from '@nestjs/common';
import { Tarea } from '../domain/tarea'
import { ListarTareasUseCase } from '../application/tareas.use-cases';

@Controller()
export class TareasController {
    constructor(
        private readonly listarTareas: ListarTareasUseCase
    ) {}

    @Get('tareas')
    listar() : Promise<Tarea[]> {
        return this.listarTareas.ejecutar();
    }
}

/*Si, se crean todos los casos de uso al iniciar la aplicacion,
aunque hay mecanismos de alcance que todavia no vamos a ver.*/