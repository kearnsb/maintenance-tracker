export declare class WorkRequest {
    work_order_id: number;
    facility_id: number;
    employee_id: number;
    status: string;
    description: string;
    created_at: Date;
    completed_at?: Date | null;
}
