import { IsOptional, IsString, MinLength } from 'class-validator';

export class QuestionDto {
  @IsString()
  @MinLength(1)
  question!: string;

  @IsOptional()
  @IsString()
  conversationId?: string;
}