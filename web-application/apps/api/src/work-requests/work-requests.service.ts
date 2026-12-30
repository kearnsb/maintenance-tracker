import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateWorkRequestDto } from './dto/create-work-request.dto.js';
import { UpdateWorkRequestDto } from './dto/update-work-request.dto.js';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { WorkRequest } from './entities/work-request.entity.js';

@Injectable()
export class WorkRequestsService {
  constructor(
    @InjectRepository(WorkRequest)
    private readonly workrequestsRepository: Repository<WorkRequest>,
  ) {}

  create(createWorkRequestDto: CreateWorkRequestDto) {
    const workRequest = new WorkRequest();
    workRequest.facility_id = createWorkRequestDto.facility_id;
    workRequest.employee_id = createWorkRequestDto.employee_id;
    workRequest.status = createWorkRequestDto.status;
    workRequest.description = createWorkRequestDto.description;

    return this.workrequestsRepository.save(workRequest);
  }

  async findAll(): Promise<WorkRequest[]> {
    return await this.workrequestsRepository.find();
  }

  async findOpenRequestsByFacilityId(facility_id: number): Promise<WorkRequest[]> {
    return await this.workrequestsRepository.find({
      where: { facility_id },
    });
  }

  findOne(id: number) {
    return this.workrequestsRepository.findOneBy({ work_order_id: id});
  }

  async update(
    id: number,
    updateWorkRequestDto: UpdateWorkRequestDto
  ): Promise<WorkRequest> {
    const workRequestResult = await this.workrequestsRepository.preload({
      work_order_id: id,
      ...updateWorkRequestDto,
    });

    if (!workRequestResult) {
      throw new NotFoundException(`Work Requet with ID ${id} not found`);
    }

    return this.workrequestsRepository.save(workRequestResult);
  }


}
