import { PartialType } from '@nestjs/mapped-types';
import { CreateRoleDto } from './create-role.dto';
import { IsNotEmpty } from 'class-validator';

export class UpdateRoleDto extends PartialType(CreateRoleDto) {
    @IsNotEmpty({ message: 'El código no puede estar vacío' })
    code!: string;

    @IsNotEmpty({ message: 'El nombre no puede estar vacío' })
    name!: string;

    is_active!: boolean;
}
