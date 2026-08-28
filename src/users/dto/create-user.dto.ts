import {
  IsBoolean,
  IsEmail,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUUID,
  Matches,
  MaxLength,
  MinLength,
} from 'class-validator';
import { Transform } from 'class-transformer';

export class CreateUserDto {

  @Transform(({ value }: { value: unknown }) => typeof value === 'string' ? value.trim() : value)
  @MaxLength(10, { message: 'El código de usuario no puede superar los 10 caracteres' })
  @MinLength(3, { message: 'El código de usuario debe tener al menos 3 caracteres' })
  @IsString({ message: 'El código de usuario debe ser texto' })
  @IsNotEmpty({ message: 'El código de usuario es requerido' })
  username!: string;

  @Transform(({ value }: { value: unknown }) => typeof value === 'string' ? value.trim() : value)
  @MaxLength(120, { message: 'El nombre de usuario no puede superar los 120 caracteres' })
  @IsString({ message: 'El nombre de usuario debe ser texto' })
  @IsNotEmpty({ message: 'El nombre de usuario es requerido' })
  fullName!: string;

  @Transform(({ value }: { value: unknown }) => typeof value === 'string' ? value.trim() : value)
  @MaxLength(72, { message: 'La contraseña no puede superar 72 caracteres' })
  @MinLength(8, { message: 'La contraseña debe tener al menos 8 caracteres' })
  @IsNotEmpty({ message: 'La contraseña es requerida' })
  @IsString({ message: 'La contraseña debe ser texto'})
  password!: string;

  @IsOptional()
  @IsBoolean({ message: 'El estado activo debe ser un valor booleano' })
  isActive?: boolean;

  @Transform(({ value }: { value: unknown }) => typeof value === 'string' ? value.trim() : value)
  @IsOptional()
  @IsEmail({}, { message: 'El correo electrónico no tiene un formato válido' })
  @MaxLength(255, { message: 'El correo electrónico no puede superar los 255 caracteres' })
  email?: string;

  @IsOptional()
  @IsUUID(undefined, { message: 'El identificador del rol debe ser un UUID válido' })
  roleId?: string;

  @IsOptional()
  @IsString({ message: 'El teléfono debe ser número' })
  @Matches(/^\+?[0-9]+$/, { message: 'El teléfono solo puede contener números (56912345678)' })
  @MaxLength(11, { message: 'El teléfono no puede superar los 11 caracteres' })
  phone?: string;

  @Transform(({ value }: { value: unknown }) => typeof value === 'string' ? value.trim() : value)
  @IsOptional()
  @IsString({ message: 'El cargo debe ser texto' })
  @MaxLength(120, { message: 'El cargo no puede superar los 120 caracteres' })
  position?: string;

  @Transform(({ value }: { value: unknown }) => typeof value === 'string' ? value.trim() : value)
  @IsOptional()
  @IsString({ message: 'El departamento debe ser texto' })
  @MaxLength(120, { message: 'El departamento no puede superar los 120 caracteres' })
  department?: string;

  @IsOptional()
  profilePhotoUrl?: string;
}
