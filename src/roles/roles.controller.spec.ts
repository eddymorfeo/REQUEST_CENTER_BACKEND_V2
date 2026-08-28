import { Test, TestingModule } from '@nestjs/testing';
import { CreateRoleDto } from './dto/create-role.dto';
import { UpdateRoleDto } from './dto/update-role.dto';
import { RolesController } from './roles.controller';
import { RolesService } from './roles.service';

describe('RolesController', () => {
  let controller: RolesController;
  let service: {
    create: jest.Mock;
    findAll: jest.Mock;
    findOne: jest.Mock;
    update: jest.Mock;
    remove: jest.Mock;
  };

  const roleId = '839495a4-551a-4427-9d9a-34ec2a13c6f7';

  beforeEach(async () => {
    service = {
      create: jest.fn(),
      findAll: jest.fn(),
      findOne: jest.fn(),
      update: jest.fn(),
      remove: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      controllers: [RolesController],
      providers: [{ provide: RolesService, useValue: service }],
    }).compile();

    controller = module.get<RolesController>(RolesController);
  });

  afterEach(() => jest.clearAllMocks());

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should delegate role creation to the service', async () => {
    const dto: CreateRoleDto = {
      code: 'FISCAL',
      name: 'Fiscal',
      is_active: true,
    };
    const expected = { id: roleId, ...dto };
    service.create.mockResolvedValue(expected);

    await expect(controller.create(dto)).resolves.toEqual(expected);
    expect(service.create).toHaveBeenCalledWith(dto);
  });

  it('should delegate finding all roles to the service', async () => {
    const expected = [{ id: roleId, code: 'FISCAL', name: 'Fiscal' }];
    service.findAll.mockResolvedValue(expected);

    await expect(controller.findAll()).resolves.toEqual(expected);
    expect(service.findAll).toHaveBeenCalledTimes(1);
  });

  it('should delegate finding one role to the service', async () => {
    const expected = { id: roleId, code: 'FISCAL', name: 'Fiscal' };
    service.findOne.mockResolvedValue(expected);

    await expect(controller.findOne(roleId)).resolves.toEqual(expected);
    expect(service.findOne).toHaveBeenCalledWith(roleId);
  });

  it('should delegate updating a role to the service', async () => {
    const dto: UpdateRoleDto = {
      code: 'AUDITOR',
      name: 'Auditor',
      is_active: false,
    };
    const expected = { id: roleId, ...dto };
    service.update.mockResolvedValue(expected);

    await expect(controller.update(roleId, dto)).resolves.toEqual(expected);
    expect(service.update).toHaveBeenCalledWith(roleId, dto);
  });

  it('should delegate removing a role to the service', async () => {
    const expected = 'Rol "Fiscal" eliminado correctamente';
    service.remove.mockResolvedValue(expected);

    await expect(controller.remove(roleId)).resolves.toBe(expected);
    expect(service.remove).toHaveBeenCalledWith(roleId);
  });
});
