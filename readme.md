Resumen para continuar la tutoría
Estoy aprendiendo TypeScript y desarrollo full stack con una app de planificación de tareas. Ya conocía POO, SOLID y arquitectura, así que la tutoría avanza con ejercicios prácticos y explicaciones paso a paso: prefiero implementar yo el código y que la IA lo revise, sin que me dé toda la solución de entrada.
Repositorio
Convertí el proyecto en un monorepo. La raíz Git ahora es Curso_Typescript, con dos carpetas:
- planificador-api/: backend NestJS.
- planificador-web/: frontend React + TypeScript + Vite + Storybook.
Moví la carpeta .git de planificador-api a la raíz, Git reconoció los archivos movidos y ya hice un commit con ambos proyectos. La API tiene cambios locales posteriores a ese commit; revisar git status antes de continuar.
Backend: planificador-api
API NestJS con arquitectura por capas en src/tareas/:
- domain/tarea.ts: entidad Tarea, con id, titulo, estado; EstadoTarea es una unión literal: "PENDIENTE" | "EN_PROGRESO" | "COMPLETADA". El título no puede estar vacío; actualmente la entidad lanza BadRequestException.
- domain/tareas.repository.ts: interfaz TareasRepository y token TAREAS_REPOSITORY = Symbol(...).
- infrastructure/in-memory-tareas.repository.ts: repositorio en memoria con guardar, listar, buscarPorId y eliminar.
- application/tareas.use-cases.ts: CrearTareaUseCase, ListarTareasUseCase, CompletarTareaUseCase, EliminarTareaUseCase.
- presentation/tareas.controller.ts: rutas HTTP para listar, crear, completar y eliminar.
- presentation/dto/crear-tarea.dto.ts: DTO de creación con validaciones de class-validator.
- tareas.module.ts: registra controlador, casos de uso y provider { provide: TAREAS_REPOSITORY, useClass: InMemoryTareasRepository }.
- AppModule importa TareasModule.
- main.ts activa ValidationPipe global.
Endpoints probados con Postman:
- GET /tareas
- POST /tareas, body con titulo
- PATCH /tareas/:id/completar
- DELETE /tareas/:id
Los casos de ID inexistente en completar/eliminar se traducen a NotFoundException en el controlador. La colección está en planificador-api/postman/Planificador API.postman_collection.json.

Aprendimos la diferencia entre interfaz y token de inyección, @Injectable, @Inject, providers, módulos, promesas y await, DTOs y validación. Se acordó dejar para más adelante un iterador propio con Symbol.iterator por interés didáctico. También queda pendiente desacoplar el dominio de las excepciones HTTP de Nest y estudiar filtros, pero no implementarlo aún.
Frontend: planificador-web
Scaffold de React + TypeScript + Vite. Storybook está instalado y abre. Tailwind CSS v4 también está instalado y configurado con @tailwindcss/vite. src/index.css importa Tailwind; .storybook/preview.tsx importa ese CSS global. Se añadió la referencia /// <reference types="vite/client" /> para resolver el tipo de la importación CSS en Storybook.

La app principal (src/App.tsx) todavía es la pantalla de ejemplo de Vite.

Componente propio:
- src/components/TareaItem.tsx
- src/components/TareaItem.css
- src/components/TareaItem.stories.tsx
TareaItem recibe titulo, estado, onCompletar? y onEliminar?. Tiene una historia Pendiente con callbacks fn(); se había creado también una historia Completada, pero en la última revisión del archivo solo aparecía Pendiente, así que verificar y restaurar esa variante si falta.

El usuario eliminó los ejemplos generados bajo src/stories/. Eso debería estar bien: la configuración de Storybook busca historias con un glob general y el componente propio vive en src/components/. Si Storybook muestra un error, revisar que no esté intentando abrir una historia ya eliminada.
Diseño acordado para la interfaz
La tarjeta de tarea debería mostrar solo el título. El estado no se presenta como texto; determina el color: verde para completada y naranja para pendiente. El botón para completar va a la derecha. Al arrastrar hacia la izquierda, se revela un botón rojo para eliminar; el gesto no debe borrar inmediatamente para evitar accidentes.

La tutoría empezó a reescribir el estilo de TareaItem con Tailwind. El último punto explicado fue por qué se usa className={`... ${color}`}: las llaves insertan una expresión JS en JSX y los backticks permiten interpolar la variable color en la cadena de clases. El usuario estaba por implementar el cambio visual en el componente.
Próximo paso sugerido
Continuar con el estilo de TareaItem usando Tailwind, primero verificando las variantes pendiente y completada en Storybook. Luego implementar el gesto de arrastre para revelar eliminar. Después reemplazar la pantalla de ejemplo de Vite con una lista de tareas y, más adelante, conectar el frontend a la API.