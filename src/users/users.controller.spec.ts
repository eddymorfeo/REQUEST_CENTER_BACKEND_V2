import { Test, TestingModule } from '@nestjs/testing';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';

describe('UsersController', () => {
  let controller: UsersController;
  let service: {
    create: jest.Mock;
    findAll: jest.Mock;
    findOne: jest.Mock;
    update: jest.Mock;
    remove: jest.Mock;
  };

  const userId = '839495a4-551a-4427-9d9a-34ec2a13c6f7';

  beforeEach(async () => {
    service = {
      create: jest.fn(),
      findAll: jest.fn(),
      findOne: jest.fn(),
      update: jest.fn(),
      remove: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      controllers: [UsersController],
      providers: [{ provide: UsersService, useValue: service }],
    }).compile();

    controller = module.get<UsersController>(UsersController);
  });

  afterEach(() => jest.clearAllMocks());

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should delegate user creation to the service', async () => {
    const dto: CreateUserDto = {
      username: 'ricardo.yau',
      fullName: 'Ricardo Yau',
      password: 'SecurePassword123!',
    };
    const expected = { id: userId, ...dto };
    service.create.mockResolvedValue(expected);

    await expect(controller.create(dto)).resolves.toEqual(expected);
    expect(service.create).toHaveBeenCalledWith(dto);
  });

  it('should delegate finding all users to the service', async () => {
    const expected = [{ id: userId, username: 'ricardo.yau' }];
    service.findAll.mockResolvedValue(expected);

    await expect(controller.findAll()).resolves.toEqual(expected);
    expect(service.findAll).toHaveBeenCalledTimes(1);
  });

  it('should delegate finding one user to the service', async () => {
    const expected = { id: userId, username: 'ricardo.yau' };
    service.findOne.mockResolvedValue(expected);

    await expect(controller.findOne(userId)).resolves.toEqual(expected);
    expect(service.findOne).toHaveBeenCalledWith(userId);
  });

  it('should delegate updating a user to the service', async () => {
    const dto: UpdateUserDto = { fullName: 'Ricardo Yau Actualizado' };
    const expected = { id: userId, ...dto };
    service.update.mockResolvedValue(expected);

    await expect(controller.update(userId, dto)).resolves.toEqual(expected);
    expect(service.update).toHaveBeenCalledWith(userId, dto);
  });

  it('should delegate removing a user to the service', async () => {
    const expected = 'Usuario "Ricardo Yau" eliminado correctamente';
    service.remove.mockResolvedValue(expected);

    await expect(controller.remove(userId)).resolves.toBe(expected);
    expect(service.remove).toHaveBeenCalledWith(userId);
  });
});
