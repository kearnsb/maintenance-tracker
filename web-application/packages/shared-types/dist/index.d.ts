export interface Facility {
    id: number;
    name: string;
}
export declare const MaintenanceStatus: {
    readonly OPEN: "OPEN";
    readonly COMPLETED: "COMPLETED";
};
export type MaintenanceStatusType = typeof MaintenanceStatus[keyof typeof MaintenanceStatus];
export interface WorkRequest {
    work_request_id: number;
    facility_id: number;
    employee_id: number;
    status: string;
    description: string;
    created_at: Date;
    completed_at: Date | null;
}
