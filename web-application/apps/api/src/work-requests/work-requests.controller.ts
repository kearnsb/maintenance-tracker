import { Controller, Get, Post, Body, Patch, Param, Delete, Query } from '@nestjs/common';
import { WorkRequestsService } from './work-requests.service.js';
import { CreateWorkRequestDto } from './dto/create-work-request.dto.js';
import { UpdateWorkRequestDto } from './dto/update-work-request.dto.js';
import { FilterWorkRequestsDto } from './dto/filter-work-requests.dto.js';

@Controller('work-requests')
export class WorkRequestsController {
  constructor(private readonly workRequestsService: WorkRequestsService) {}

  @Post()
  create(@Body() createWorkRequestDto: CreateWorkRequestDto) {
    return this.workRequestsService.create(createWorkRequestDto);
  }

  @Get()
  findAll(@Query() filterDto: FilterWorkRequestsDto) {
    return this.workRequestsService.findAll(filterDto);
  }

  @Get('facility/:facility_id')
  findOpenRequestsByFacilityId(@Param('facility_id') facility_id: string) {
    return this.workRequestsService.findOpenRequestsByFacilityId(+facility_id);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.workRequestsService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateWorkRequestDto: UpdateWorkRequestDto) {
    return this.workRequestsService.update(+id, updateWorkRequestDto);
  }

}
