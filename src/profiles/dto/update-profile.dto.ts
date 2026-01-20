import { ApiProperty } from '@nestjs/swagger';
import {
  IsString,
  IsNotEmpty,
  IsEmail,
  IsOptional,
  IsInt,
  Min,
} from 'class-validator';

export class UpdateProfileDto {
  @ApiProperty({
    description: 'First name of the profile',
    example: 'John',
    required: false,
  })
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  firstName?: string;

  @ApiProperty({
    description: 'Last name of the profile',
    example: 'Doe',
    required: false,
  })
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  lastName?: string;

  @ApiProperty({
    description: 'Email address of the profile',
    example: 'john.doe@example.com',
    required: false,
  })
  @IsOptional()
  @IsEmail()
  @IsNotEmpty()
  email?: string;

  @ApiProperty({
    description: 'Age of the profile',
    example: 25,
    required: false,
  })
  @IsOptional()
  @IsInt()
  @Min(1)
  age?: number;
}

