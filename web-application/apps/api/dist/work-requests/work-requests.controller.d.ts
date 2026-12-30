import { WorkRequestsService } from './work-requests.service.js';
import { CreateWorkRequestDto } from './dto/create-work-request.dto.js';
import { UpdateWorkRequestDto } from './dto/update-work-request.dto.js';
export declare class WorkRequestsController {
    private readonly workRequestsService;
    constructor(workRequestsService: WorkRequestsService);
    create(createWorkRequestDto: CreateWorkRequestDto): Promise<import("./entities/work-request.entity.js").WorkRequest>;
    findAll(): Promise<import("./entities/work-request.entity.js").WorkRequest[]>;
    findOpenRequestsByFacilityId(facility_id: string): Promise<import("./entities/work-request.entity.js").WorkRequest[]>;
    findOne(id: string): Promise<import("./entities/work-request.entity.js").WorkRequest | null>;
    update(id: string, updateWorkRequestDto: UpdateWorkRequestDto): Promise<import("./entities/work-request.entity.js").WorkRequest>;
}
