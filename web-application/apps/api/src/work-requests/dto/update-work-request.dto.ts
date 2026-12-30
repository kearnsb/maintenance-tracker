import { PartialType } from '@nestjs/mapped-types';
import { CreateWorkRequestDto } from './create-work-request.dto.js';

export class UpdateWorkRequestDto extends PartialType(CreateWorkRequestDto) {}
