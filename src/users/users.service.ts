import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './user.entity';
import { DataSource, Repository } from 'typeorm';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User) private userRepo: Repository<User>,
    private dataSource: DataSource,
  ) {}

  /**
   * Create a new user
   * Transaction is used to create a new user
   * @param dto
   * @returns User
   */
  async create(dto: CreateUserDto) {
    return this.dataSource.transaction(async (manager) => {
      const user = manager.create(User, dto);
      return manager.save(user);
    });
  }

  /**
   * Show all users
   * @returns User[]
   */
  async findAll() {
    return this.userRepo.find();
  }

  /**
   * Show a single user
   * @param id
   * @returns User | null
   */
  async findOne(id: number) {
    const user = await this.userRepo.findOneBy({ id });

    if (!user) throw new NotFoundException('User not found');

    return user;
  }

  /**
   * Update user by id
   * @param id
   * @param dto
   * @returns User
   */
  async update(id: number, dto: UpdateUserDto) {
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      const user = await queryRunner.manager.findOneBy(User, { id });

      if (!user) throw new NotFoundException('User not found');

      queryRunner.manager.merge(User, user, dto);
      await queryRunner.manager.save(user);

      await queryRunner.commitTransaction();
      return user;
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw error;
    } finally {
      await queryRunner.release();
    }
  }

  /**
   * Delete user by id
   * @param id
   * @returns { message: string }
   */
  async remove(id: number) {
    await this.userRepo.delete(id);
    return {
      message: 'User deleted successfully',
    };
  }
}
