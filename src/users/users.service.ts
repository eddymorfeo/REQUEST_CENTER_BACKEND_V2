import { NotFoundException, Injectable, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import * as bcrypt from 'bcrypt';
import { Repository, QueryFailedError } from 'typeorm';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { User } from './entities/user.entity';

@Injectable()
export class UsersService {

  private readonly passwordSaltRounds = 12;

  constructor(
    @InjectRepository(User) private readonly userRepository: Repository<User>
  ) {}

  async create(createUserDto: CreateUserDto) {
    const { password, ...userData } = createUserDto;
    const passwordHash = await bcrypt.hash(
      password,
      this.passwordSaltRounds,
    );
    const user = this.userRepository.create({
      ...userData,
      passwordHash,
    });

    try {
      const savedUser = await this.userRepository.save(user);
      const {
        passwordHash: storedPasswordHash,
        ...userWithoutPasswordHash
      } = savedUser;
      void storedPasswordHash;

      return userWithoutPasswordHash;
    } catch (error: unknown) {
      if (
        error instanceof QueryFailedError &&
        (error.driverError as { code?: string }).code === '23505'
      ) {
        throw new ConflictException(
          "Ya existe un usuario con el nombre de usuario " + createUserDto.username,
        );
      }

      throw error;
    }
  }

  findAll() {
    return this.userRepository.find();
  }

  async findOne(id: string) {
    const user = await this.userRepository.findOneBy({ id });

    if (!user) {
      throw new NotFoundException('Usuario no encontrado');
    }

    return user;
  }

  async update(id: string, updateUserDto: UpdateUserDto) {
    const user = await this.findOne(id);
    user.fullName = updateUserDto.fullName;
    return this.userRepository.save(user);
  }

  async remove(id: string) {
    const user = await this.findOne(id);
    await this.userRepository.remove(user);
    return 'Usuario "'+ user.fullName + '" eliminado correctamente';
  }
}
