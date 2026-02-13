import { IsEmail, IsNotEmpty, MinLength } from 'class-validator';

export class CreateUserDto {
  @IsNotEmpty({ message: 'Enter your first name' })
  firstName: string;

  @IsNotEmpty({ message: 'Enter your last name' })
  lastName: string;

  @IsEmail({}, { message: 'Invalid email address' })
  email: string;

  @MinLength(6, { message: 'Password must be at least 6 characters' })
  password: string;
}
