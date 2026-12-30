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
import { Controller, Get, Post, Body, Patch, Param } from '@nestjs/common';
import { WorkRequestsService } from './work-requests.service.js';
import { CreateWorkRequestDto } from './dto/create-work-request.dto.js';
import { UpdateWorkRequestDto } from './dto/update-work-request.dto.js';
let WorkRequestsController = class WorkRequestsController {
    workRequestsService;
    constructor(workRequestsService) {
        this.workRequestsService = workRequestsService;
    }
    create(createWorkRequestDto) {
        return this.workRequestsService.create(createWorkRequestDto);
    }
    findAll() {
        return this.workRequestsService.findAll();
    }
    findOpenRequestsByFacilityId(facility_id) {
        return this.workRequestsService.findOpenRequestsByFacilityId(+facility_id);
    }
    findOne(id) {
        return this.workRequestsService.findOne(+id);
    }
    update(id, updateWorkRequestDto) {
        return this.workRequestsService.update(+id, updateWorkRequestDto);
    }
};
__decorate([
    Post(),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [CreateWorkRequestDto]),
    __metadata("design:returntype", void 0)
], WorkRequestsController.prototype, "create", null);
__decorate([
    Get(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], WorkRequestsController.prototype, "findAll", null);
__decorate([
    Get('facility/:facility_id'),
    __param(0, Param('facility_id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], WorkRequestsController.prototype, "findOpenRequestsByFacilityId", null);
__decorate([
    Get(':id'),
    __param(0, Param('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], WorkRequestsController.prototype, "findOne", null);
__decorate([
    Patch(':id'),
    __param(0, Param('id')),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, UpdateWorkRequestDto]),
    __metadata("design:returntype", void 0)
], WorkRequestsController.prototype, "update", null);
WorkRequestsController = __decorate([
    Controller('work-requests'),
    __metadata("design:paramtypes", [WorkRequestsService])
], WorkRequestsController);
export { WorkRequestsController };
//# sourceMappingURL=work-requests.controller.js.map