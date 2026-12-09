import { IsString, Matches } from 'class-validator';

export class CrearTareaDto {
  @IsString({ message: 'El título debe ser texto' })
  @Matches(/\S/, { message: 'El título no puede estar vacío' })
  titulo: string;
}

/*Es responsabilidad del DTO que lleguen solo solicitudes validad al CU
porque de esta forma no se tiene que preocupar por manejar errores HTTP. */