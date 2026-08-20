import { IsBoolean, IsNotEmpty, IsOptional, IsString, MaxLength } from "class-validator";


export class CreateRoleDto {

    @IsString()
    @IsNotEmpty({ message: 'El código de role es requerido' })
    @MaxLength(50)
    code!: string;

    @IsString()
    @IsNotEmpty({ message: 'El nombre de role es requerido' })
    @MaxLength(50)
    name!: string;

    @IsOptional()
    @IsBoolean()
    is_active?: boolean;
}
