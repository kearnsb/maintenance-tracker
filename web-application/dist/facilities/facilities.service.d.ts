import { CreateFacilityDto } from './dto/create-facility.dto.js';
import { UpdateFacilityDto } from './dto/update-facility.dto.js';
import { Repository } from 'typeorm';
import { Facility } from './facility.entity.js';
export declare class FacilitiesService {
    private readonly facilitiesRepository;
    constructor(facilitiesRepository: Repository<Facility>);
    create(createFacilityDto: CreateFacilityDto): Promise<Facility>;
    findAll(): Promise<Facility[]>;
    findOne(id: number): Promise<Facility | null>;
    update(id: number, updateFacilityDto: UpdateFacilityDto): Promise<Facility>;
}
