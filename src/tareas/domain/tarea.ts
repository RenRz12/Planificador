export type EstadoTarea =
  | "PENDIENTE"
  | "EN_PROGRESO"
  | "COMPLETADA";

export class Tarea {
  constructor(
    public readonly id: string,
    public readonly titulo: string,
    public estado: EstadoTarea = "PENDIENTE",
  ) {
    if (!titulo.trim()) {
      throw new Error("El título es obligatorio");
    }
  }
}