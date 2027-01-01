import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateWorkRequestDto } from './dto/create-work-request.dto.js';
import { UpdateWorkRequestDto } from './dto/update-work-request.dto.js';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { WorkRequest } from './entities/work-request.entity.js';
import { FilterWorkRequestsDto } from './dto/filter-work-requests.dto.js';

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

  async findAll(dto: FilterWorkRequestsDto) {
    const { facility_id, status, sortBy, sortOrder = 'DESC', page = 1, limit = 25} = dto;

    const query = this.workrequestsRepository.createQueryBuilder('work_request');

    if(facility_id) {
      query.andWhere('work_request.facility_id = :facility_id', { facility_id });
    }

    if(status) {
      query.andWhere('work_request.status = :status', { status: status });
    }

   
    query.orderBy(`work_request.${sortBy}`, sortOrder);

    query.skip((page - 1) * limit).take(limit);

    const [data, total] = await query.getManyAndCount();
    
    return {
      data,
      meta: {
        total,
        page,
        limit,
      }};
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
