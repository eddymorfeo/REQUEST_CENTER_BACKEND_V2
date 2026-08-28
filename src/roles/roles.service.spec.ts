import { ConflictException, NotFoundException } from '@nestjs/common';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Test, TestingModule } from '@nestjs/testing';
import { QueryFailedError } from 'typeorm';
import { CreateRoleDto } from './dto/create-role.dto';
import { UpdateRoleDto } from './dto/update-role.dto';
import { Role } from './entities/role.entity';
import { RolesService } from './roles.service';

describe('RolesService', () => {
  let service: RolesService;
  let repository: {
    save: jest.Mock;
    find: jest.Mock;
    findOneBy: jest.Mock;
    remove: jest.Mock;
  };

  const roleId = '839495a4-551a-4427-9d9a-34ec2a13c6f7';

  const createRole = (): Role => ({
    id: roleId,
    code: 'FISCAL',
    name: 'Fiscal',
    is_active: true,
  });

  const createDto: CreateRoleDto = {
    code: 'FISCAL',
    name: 'Fiscal',
    is_active: true,
  };

  beforeEach(async () => {
    repository = {
      save: jest.fn(),
      find: jest.fn(),
      findOneBy: jest.fn(),
      remove: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        RolesService,
        {
          provide: getRepositoryToken(Role),
          useValue: repository,
        },
      ],
    }).compile();

    service = module.get<RolesService>(RolesService);
  });

  afterEach(() => jest.clearAllMocks());

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should create a role', async () => {
    const role = createRole();
    repository.save.mockResolvedValue(role);

    await expect(service.create(createDto)).resolves.toEqual(role);
    expect(repository.save).toHaveBeenCalledWith(createDto);
  });

  it('should throw ConflictException when role code already exists', async () => {
    const duplicateError = new QueryFailedError(
      'INSERT INTO role',
      [],
      Object.assign(new Error('duplicate key'), { code: '23505' }),
    );
    repository.save.mockRejectedValue(duplicateError);

    await expect(service.create(createDto)).rejects.toThrow(ConflictException);
    await expect(service.create(createDto)).rejects.toThrow(
      'Ya existe un rol con el código FISCAL',
    );
  });

  it('should propagate unexpected errors when creating a role', async () => {
    repository.save.mockRejectedValue(new Error('Connection lost'));

    await expect(service.create(createDto)).rejects.toThrow('Connection lost');
  });

  it('should return all roles', async () => {
    const roles = [createRole()];
    repository.find.mockResolvedValue(roles);

    await expect(service.findAll()).resolves.toEqual(roles);
    expect(repository.find).toHaveBeenCalledTimes(1);
  });

  it('should return a role by id', async () => {
    const role = createRole();
    repository.findOneBy.mockResolvedValue(role);

    await expect(service.findOne(roleId)).resolves.toEqual(role);
    expect(repository.findOneBy).toHaveBeenCalledWith({ id: roleId });
  });

  it('should throw NotFoundException when role does not exist', async () => {
    repository.findOneBy.mockResolvedValue(null);

    await expect(service.findOne(roleId)).rejects.toThrow(NotFoundException);
    await expect(service.findOne(roleId)).rejects.toThrow('Rol no encontrado');
  });

  it('should update an existing role', async () => {
    const role = createRole();
    const updateDto: UpdateRoleDto = {
      code: 'AUDITOR',
      name: 'Auditor',
      is_active: false,
    };
    repository.findOneBy.mockResolvedValue(role);
    repository.save.mockImplementation((value: Role) => Promise.resolve(value));

    const result = await service.update(roleId, updateDto);

    expect(result).toEqual(expect.objectContaining(updateDto));
    expect(repository.save).toHaveBeenCalledWith(
      expect.objectContaining({ id: roleId, ...updateDto }),
    );
  });

  it('should preserve is_active when it is not provided on update', async () => {
    const role = createRole();
    const updateDto = {
      code: 'FISCAL',
      name: 'Fiscal actualizado',
    } as UpdateRoleDto;
    repository.findOneBy.mockResolvedValue(role);
    repository.save.mockImplementation((value: Role) => Promise.resolve(value));

    const result = await service.update(roleId, updateDto);

    expect(result.is_active).toBe(true);
  });

  it('should remove an existing role', async () => {
    const role = createRole();
    repository.findOneBy.mockResolvedValue(role);
    repository.remove.mockResolvedValue(role);

    await expect(service.remove(roleId)).resolves.toBe(
      'Rol "Fiscal" eliminado correctamente',
    );
    expect(repository.remove).toHaveBeenCalledWith(role);
  });
});
