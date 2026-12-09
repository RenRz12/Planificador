import { Body, Controller, Get, Post } from '@nestjs/common';
import { Tarea } from '../domain/tarea'
import { CrearTareaUseCase, ListarTareasUseCase } from '../application/tareas.use-cases';

@Controller()
export class TareasController {
    constructor(
        private readonly listarTareas: ListarTareasUseCase,
        private readonly crearTareas: CrearTareaUseCase
    ) {}

    @Get('tareas')
    listar() : Promise<Tarea[]> {
        return this.listarTareas.ejecutar();
    }

    @Post('tareas') 
    crear(@Body('titulo') titulo: string): Promise<Tarea> {
        return this.crearTareas.ejecutar(titulo);
    }
}



/*Si, se crean todos los casos de uso al iniciar la aplicacion,
aunque hay mecanismos de alcance que todavia no vamos a ver.*/