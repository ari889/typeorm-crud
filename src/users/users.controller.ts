import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  /**
   * Create user
   * @param dto
   * @returns User
   */
  @Post()
  create(@Body() dto: CreateUserDto) {
    return this.usersService.create(dto);
  }

  /**
   * Get all users
   * @returns User[]
   */
  @Get()
  findAll() {
    return this.usersService.findAll();
  }

  /**
   * Get user by id
   * @param id
   * @returns User
   */
  @Get(':id')
  findOne(
    @Param('id', new ParseIntPipe({ errorHttpStatusCode: 422 })) id: number,
  ) {
    return this.usersService.findOne(id);
  }

  /**
   * Update user by id
   * @param id
   * @param dto
   * @returns User
   */
  @Patch(':id')
  update(
    @Param('id', new ParseIntPipe({ errorHttpStatusCode: 422 })) id: number,
    @Body() dto: UpdateUserDto,
  ) {
    return this.usersService.update(id, dto);
  }

  /**
   * Delete user by id
   * @param id
   * @returns { message: string }
   */
  @Delete(':id')
  remove(
    @Param('id', new ParseIntPipe({ errorHttpStatusCode: 422 })) id: number,
  ) {
    return this.usersService.remove(id);
  }
}
