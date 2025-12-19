import { IsString, MinLength, IsDate } from 'class-validator';
import { Type } from 'class-transformer';

export class CreatePostDto {
  @IsString()
  @MinLength(5)
  title: string;

  @IsString()
  @MinLength(5)
  description: string;

  @Type(() => Date)
  @IsDate()
  created_at: Date;
}
