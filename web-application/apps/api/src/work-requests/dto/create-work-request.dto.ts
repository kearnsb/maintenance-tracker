import { Type } from 'class-transformer';
import { IsDate, IsNumber, IsOptional, IsString } from 'class-validator';
import { MaintenanceStatus, WorkRequest } from '@maintenance-tracker/shared-types';


export class CreateWorkRequestDto implements Partial<WorkRequest> {
    @IsNumber()
    facility_id: number;

    @IsNumber()
    employee_id: number;

    @IsString()
    status: string = MaintenanceStatus.OPEN;

    @IsString()
    description: string;

    @IsOptional()
    @Type(() => Date)
    @IsDate()
    created_at: Date;

    @IsOptional()
    @Type(() => Date)
    @IsDate()
    completed_at: Date | null;
}
