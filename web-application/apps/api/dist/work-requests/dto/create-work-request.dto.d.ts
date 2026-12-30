import { WorkRequest } from '@maintenance-tracker/shared-types';
export declare class CreateWorkRequestDto implements Partial<WorkRequest> {
    facility_id: number;
    employee_id: number;
    status: string;
    description: string;
    created_at: Date;
    completed_at: Date | null;
}
