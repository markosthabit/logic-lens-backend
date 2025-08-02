import { IsString, Length } from 'class-validator';

export class AnalyzeDto {
  @IsString()
  @Length(3, 1000, {
    message: 'Sentence must be between 3 and 1000 characters',
  })
  sentence: string;
}