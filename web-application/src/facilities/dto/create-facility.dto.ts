import { IsEmail, IsString, MinLength } from 'class-validator';

export class CreateFacilityDto {
  @IsString()
  name: string;
}
