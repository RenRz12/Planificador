import { Module } from '@nestjs/common';
import { CrearTareaUseCase } from './application/tareas.use-cases';
import { ListarTareasUseCase } from './application/tareas.use-cases';
import { CompletarTareaUseCase } from './application/tareas.use-cases';
import { TAREAS_REPOSITORY } from './domain/tareas.repository';
import { InMemoryTareasRepository } from './infrastructure/in-memory-tareas.repository';
import { TareasController } from './presentation/tareas.controller';

@Module({
    controllers: [TareasController],
    providers: [
        CrearTareaUseCase,
        ListarTareasUseCase,
        CompletarTareaUseCase,
        {
            provide: TAREAS_REPOSITORY,
            useClass: InMemoryTareasRepository
        }
    ]
})

export class TareasModule {}