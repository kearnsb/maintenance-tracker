import { FacilitiesService } from './facilities.service.js';
import { CreateFacilityDto } from './dto/create-facility.dto.js';
import { UpdateFacilityDto } from './dto/update-facility.dto.js';
export declare class FacilitiesController {
    private readonly facilitiesService;
    constructor(facilitiesService: FacilitiesService);
    create(createFacilityDto: CreateFacilityDto): Promise<import("./facility.entity.js").Facility>;
    findAll(): Promise<import("./facility.entity.js").Facility[]>;
    findOne(id: string): Promise<import("./facility.entity.js").Facility | null>;
    update(id: string, updateFacilityDto: UpdateFacilityDto): Promise<import("./facility.entity.js").Facility>;
}
