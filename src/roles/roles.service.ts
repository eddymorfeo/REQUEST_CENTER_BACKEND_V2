import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, QueryFailedError } from 'typeorm';
import { CreateRoleDto } from './dto/create-role.dto';
import { UpdateRoleDto } from './dto/update-role.dto';
import { Role } from './entities/role.entity';

@Injectable()
export class RolesService {

  constructor(
    @InjectRepository(Role) 
    private readonly roleRepository: Repository<Role>
  ) {}

async create(createRoleDto: CreateRoleDto) {
  try {
    return await this.roleRepository.save(createRoleDto);
  } catch (error: unknown) {
    if (
      error instanceof QueryFailedError &&
      (error.driverError as { code?: string }).code === '23505'
    ) {
      throw new ConflictException(
        "Ya existe un rol con el código " + createRoleDto.code,
      );
    }

    throw error;
  }
}

  findAll() {
    return this.roleRepository.find();
  }

  async findOne(id: string) {
    const role = await this.roleRepository.findOneBy({ id}); 
    if (!role) {
          throw new NotFoundException('Rol no encontrado');
        }
    return role;
  }

  async update(id: string, updateRoleDto: UpdateRoleDto) {
    const role = await this.findOne(id);
    role.name = updateRoleDto.name;
    role.code = updateRoleDto.code;
    role.is_active = updateRoleDto.is_active ?? role.is_active;
    return this.roleRepository.save(role);
  }

  async remove(id: string) {
    const role = await this.findOne(id);
    await this.roleRepository.remove(role);
    return 'Rol "'+ role.name + '" eliminado correctamente';
  }
}