import { CreateWorkRequestDto } from './dto/create-work-request.dto.js';
import { UpdateWorkRequestDto } from './dto/update-work-request.dto.js';
import { Repository } from 'typeorm';
import { WorkRequest } from './entities/work-request.entity.js';
export declare class WorkRequestsService {
    private readonly workrequestsRepository;
    constructor(workrequestsRepository: Repository<WorkRequest>);
    create(createWorkRequestDto: CreateWorkRequestDto): Promise<WorkRequest>;
    findAll(): Promise<WorkRequest[]>;
    findOpenRequestsByFacilityId(facility_id: number): Promise<WorkRequest[]>;
    findOne(id: number): Promise<WorkRequest | null>;
    update(id: number, updateWorkRequestDto: UpdateWorkRequestDto): Promise<WorkRequest>;
}
