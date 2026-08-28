import { ConflictException, NotFoundException } from '@nestjs/common';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Test, TestingModule } from '@nestjs/testing';
import * as bcrypt from 'bcrypt';
import { QueryFailedError } from 'typeorm';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { User } from './entities/user.entity';
import { UsersService } from './users.service';

describe('UsersService', () => {
  let service: UsersService;
  let createdEntity: User | undefined;
  let repository: {
    create: jest.Mock;
    save: jest.Mock;
    find: jest.Mock;
    findOneBy: jest.Mock;
    remove: jest.Mock;
  };

  const userId = '839495a4-551a-4427-9d9a-34ec2a13c6f7';

  const createUser = (): User => ({
    id: userId,
    username: 'ricardo.yau',
    fullName: 'Ricardo Yau',
    passwordHash: 'hashed-password',
    isActive: true,
    createdAt: new Date('2026-08-20T12:00:00.000Z'),
    updatedAt: new Date('2026-08-20T12:00:00.000Z'),
    email: 'ricardo.yau@example.com',
    roleId: null,
    phone: null,
    position: null,
    department: null,
    profilePhotoUrl: null,
  });

  const createDto: CreateUserDto = {
    username: 'ricardo.yau',
    fullName: 'Ricardo Yau',
    password: 'SecurePassword123!',
  };

  beforeEach(async () => {
    createdEntity = undefined;
    repository = {
      create: jest.fn((value: Partial<User>) => {
        createdEntity = value as User;
        return createdEntity;
      }),
      save: jest.fn(),
      find: jest.fn(),
      findOneBy: jest.fn(),
      remove: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UsersService,
        {
          provide: getRepositoryToken(User),
          useValue: repository,
        },
      ],
    }).compile();

    service = module.get<UsersService>(UsersService);
  });

  afterEach(() => jest.clearAllMocks());

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should create a user', async () => {
    const user = createUser();
    repository.save.mockImplementation((value: User) =>
      Promise.resolve({ ...user, passwordHash: value.passwordHash }),
    );

    const result = await service.create(createDto);

    if (!createdEntity) {
      throw new Error('Expected the repository to create a user entity');
    }

    expect(result).not.toHaveProperty('passwordHash');
    expect(createdEntity).not.toHaveProperty('password');
    expect(createdEntity.passwordHash).not.toBe(createDto.password);
    await expect(
      bcrypt.compare(createDto.password, createdEntity.passwordHash),
    ).resolves.toBe(true);
    expect(repository.save).toHaveBeenCalledWith(createdEntity);
  });

  it('should throw ConflictException when username already exists', async () => {
    const duplicateError = new QueryFailedError(
      'INSERT INTO users',
      [],
      Object.assign(new Error('duplicate key'), { code: '23505' }),
    );
    repository.save.mockRejectedValue(duplicateError);

    await expect(service.create(createDto)).rejects.toThrow(ConflictException);
    await expect(service.create(createDto)).rejects.toThrow(
      'Ya existe un usuario con el nombre de usuario ricardo.yau',
    );
  });

  it('should propagate unexpected errors when creating a user', async () => {
    repository.save.mockRejectedValue(new Error('Connection lost'));

    await expect(service.create(createDto)).rejects.toThrow('Connection lost');
  });

  it('should return all users', async () => {
    const users = [createUser()];
    repository.find.mockResolvedValue(users);

    await expect(service.findAll()).resolves.toEqual(users);
    expect(repository.find).toHaveBeenCalledTimes(1);
  });

  it('should return a user by id', async () => {
    const user = createUser();
    repository.findOneBy.mockResolvedValue(user);

    await expect(service.findOne(userId)).resolves.toEqual(user);
    expect(repository.findOneBy).toHaveBeenCalledWith({ id: userId });
  });

  it('should throw NotFoundException when user does not exist', async () => {
    repository.findOneBy.mockResolvedValue(null);

    await expect(service.findOne(userId)).rejects.toThrow(NotFoundException);
    await expect(service.findOne(userId)).rejects.toThrow(
      'Usuario no encontrado',
    );
  });

  it('should update the full name of an existing user', async () => {
    const user = createUser();
    const updateDto: UpdateUserDto = { fullName: 'Ricardo Yau Actualizado' };
    repository.findOneBy.mockResolvedValue(user);
    repository.save.mockImplementation((value: User) => Promise.resolve(value));

    const result = await service.update(userId, updateDto);

    expect(result.fullName).toBe(updateDto.fullName);
    expect(repository.save).toHaveBeenCalledWith(
      expect.objectContaining({ id: userId, fullName: updateDto.fullName }),
    );
  });

  it('should remove an existing user', async () => {
    const user = createUser();
    repository.findOneBy.mockResolvedValue(user);
    repository.remove.mockResolvedValue(user);

    await expect(service.remove(userId)).resolves.toBe(
      'Usuario "Ricardo Yau" eliminado correctamente',
    );
    expect(repository.remove).toHaveBeenCalledWith(user);
  });
});
