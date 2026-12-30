import { IsEmail, IsString, MinLength } from 'class-validator';
import { Facility } from '@maintenance-tracker/shared-types';

export class CreateFacilityDto implements Partial<Facility> {
  @IsString()
  name: string;
}
