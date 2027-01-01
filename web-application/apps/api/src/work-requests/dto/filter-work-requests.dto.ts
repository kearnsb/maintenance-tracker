import { IsIn, IsInt, IsOptional, IsString, Min, Max} from 'class-validator';
import { Transform, Type } from 'class-transformer';

export class FilterWorkRequestsDto {
  // --- Filtering ---
  @IsString()
  @IsOptional()
  status?: string;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  facility_id?: number;

  // --- Sorting ---
  @IsOptional()
  @Transform(({ value }) => value?.toUpperCase())
  @IsIn(['created_at', 'facility_id'])
  sortBy?: string = 'created_at';  

  @IsOptional()
  @Transform(({ value }) => value?.toUpperCase())
  @IsIn(['ASC', 'DESC'])
  sortOrder?: 'ASC' | 'DESC' = 'DESC';

  // --- Pagination ---
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page?: number = 1;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(100)
  limit?: number = 25;
}