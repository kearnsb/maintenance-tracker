var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { WorkRequest } from './entities/work-request.entity.js';
let WorkRequestsService = class WorkRequestsService {
    workrequestsRepository;
    constructor(workrequestsRepository) {
        this.workrequestsRepository = workrequestsRepository;
    }
    create(createWorkRequestDto) {
        const workRequest = new WorkRequest();
        workRequest.facility_id = createWorkRequestDto.facility_id;
        workRequest.employee_id = createWorkRequestDto.employee_id;
        workRequest.status = createWorkRequestDto.status;
        workRequest.description = createWorkRequestDto.description;
        return this.workrequestsRepository.save(workRequest);
    }
    async findAll() {
        return await this.workrequestsRepository.find();
    }
    async findOpenRequestsByFacilityId(facility_id) {
        return await this.workrequestsRepository.find({
            where: { facility_id },
        });
    }
    findOne(id) {
        return this.workrequestsRepository.findOneBy({ work_order_id: id });
    }
    async update(id, updateWorkRequestDto) {
        const workRequestResult = await this.workrequestsRepository.preload({
            work_order_id: id,
            ...updateWorkRequestDto,
        });
        if (!workRequestResult) {
            throw new NotFoundException(`Work Requet with ID ${id} not found`);
        }
        return this.workrequestsRepository.save(workRequestResult);
    }
};
WorkRequestsService = __decorate([
    Injectable(),
    __param(0, InjectRepository(WorkRequest)),
    __metadata("design:paramtypes", [Repository])
], WorkRequestsService);
export { WorkRequestsService };
//# sourceMappingURL=work-requests.service.js.map