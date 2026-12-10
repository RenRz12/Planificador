export type EstadoTarea = 'PENDIENTE' | 'COMPLETADA';

export interface TareaItemProps {
  titulo: string;
  estado: EstadoTarea;
  onCompletar?: () => void;
  onEliminar?: () => void;
}

export function TareaItem({ titulo, estado, onCompletar, onEliminar,}: TareaItemProps) {
    const color = estado === 'COMPLETADA' ? 'border-green-400 bg-green-100'
    : 'border-orange-400 bg-orange-100';
    
  return <article className={`flex items-center justify-between gap-4 rounded-lg border p-4 ${color}`}>
        <div className = "tarea-item__info">
            <p>Título: {titulo}</p>
        </div>

        <div className = "tarea-item__acciones">
            {estado === 'PENDIENTE' && onCompletar && (
                <button onClick={onCompletar}>Marcar como completada</button>
            )}

            { onEliminar && (<button onClick={onEliminar}>Eliminar</button>) }
        </div>  
    </article>;
}

/*Cuando se hace click se llama a onCompletar o onEliminar */