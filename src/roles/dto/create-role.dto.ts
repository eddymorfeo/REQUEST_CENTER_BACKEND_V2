import { IsBoolean, IsNotEmpty, IsOptional, IsString, MaxLength, MinLength } from "class-validator";
import { Transform } from "class-transformer";


export class CreateRoleDto {

    @Transform(({ value }: { value: unknown }) => typeof value === 'string' ? value.trim() : value)
    @IsString({ message: 'El código del role debe ser texto' })
    @IsNotEmpty({ message: 'El código de role no puede tener solo espacios' })
    @MaxLength(10, { message: 'El código del rol no puede superar los 10 caracteres' })
    @MinLength(6, { message: 'El código del rol debe tener al menos 6 caracteres' })
    code!: string;

    @Transform(({ value }: { value: unknown }) => typeof value === 'string' ? value.trim() : value)
    @IsString({ message: 'El nombre del role debe ser texto' })
    @IsNotEmpty({ message: 'El nombre de role no puede tener solo espacios' })
    @MaxLength(50, { message: 'El nombre del rol no puede superar los 20 caracteres' })
    name!: string;

    @IsOptional()
    @IsBoolean({ message: 'El estado activo debe ser un valor booleano' })
    is_active?: boolean;
}
