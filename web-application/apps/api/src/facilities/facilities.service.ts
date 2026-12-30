import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateFacilityDto } from './dto/create-facility.dto.js';
import { UpdateFacilityDto } from './dto/update-facility.dto.js';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Facility } from './facility.entity.js';

@Injectable()
export class FacilitiesService {
  constructor(
    @InjectRepository(Facility)
    private readonly facilitiesRepository: Repository<Facility>,
  ) {}

  create(createFacilityDto: CreateFacilityDto) {
    const facility = new Facility();
    facility.name = createFacilityDto.name;

    return this.facilitiesRepository.save(facility);
  }

  async findAll(): Promise<Facility[]> {
    return await this.facilitiesRepository.find();
  }

  findOne(id: number) {
    return this.facilitiesRepository.findOneBy({ facility_id: id });
  }
  
  async update(
    id: number,
    updateFacilityDto: UpdateFacilityDto
  ): Promise<Facility> {
    const facility_res = await this.facilitiesRepository.preload({
      facility_id : id ,
      ...updateFacilityDto,
    });

    if (!facility_res) {
      throw new NotFoundException(`Facility with ID ${id} not found`);
    }

    return this.facilitiesRepository.save(facility_res);
  }
  
}
