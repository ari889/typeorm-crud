import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './user.entity';
import { Repository } from 'typeorm';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UsersService {
  constructor(@InjectRepository(User) private userRepo: Repository<User>) {}

  /**
   * Create a new user
   * @param dto
   * @returns User
   */
  async create(dto: CreateUserDto) {
    const user = this.userRepo.create(dto);
    return this.userRepo.save(user);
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
    await this.userRepo.update(id, dto);

    return this.findOne(id);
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
