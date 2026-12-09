import { Body, Controller, Get, Post, Param, Patch, NotFoundException, Delete } from '@nestjs/common';
import { Tarea } from '../domain/tarea'
import { CompletarTareaUseCase, CrearTareaUseCase, EliminarTareaUseCase, ListarTareasUseCase } from '../application/tareas.use-cases';
import { CrearTareaDto } from './dto/crear-tarea.dto';

@Controller('/tareas')
export class TareasController {
    constructor(
        private readonly listarTareas: ListarTareasUseCase,
        private readonly crearTareas: CrearTareaUseCase,
        private readonly completarTareas: CompletarTareaUseCase,
        private readonly eliminarTareas: EliminarTareaUseCase
    ) {}

    @Get()
    listar() : Promise<Tarea[]> {
        return this.listarTareas.ejecutar();
    }

    @Post() 
    crear(@Body() dto: CrearTareaDto): Promise<Tarea> {
        return this.crearTareas.ejecutar(dto.titulo);
    }

    @Patch(':id/completar')
    async completar(@Param('id') id: string): Promise<Tarea> {
        const tarea = await this.completarTareas.ejecutar(id);
        if (!tarea) {
            throw new NotFoundException("No se ha encontrado la tarea");
        }
        return tarea;
    }

    @Delete(':id')
    async eliminar(@Param('id') id: string): Promise<Tarea> {
        const tarea = await this.eliminarTareas.ejecutar(id)
        if (!tarea) {
            throw new NotFoundException("No se ha encontrado la tarea");
        }
        return tarea;
    }
}



/*Si, se crean todos los casos de uso al iniciar la aplicacion,
aunque hay mecanismos de alcance que todavia no */