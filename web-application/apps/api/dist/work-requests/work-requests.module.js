var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Module } from '@nestjs/common';
import { WorkRequestsService } from './work-requests.service.js';
import { WorkRequestsController } from './work-requests.controller.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { WorkRequest } from './entities/work-request.entity.js';
let WorkRequestsModule = class WorkRequestsModule {
};
WorkRequestsModule = __decorate([
    Module({
        imports: [TypeOrmModule.forFeature([WorkRequest])],
        controllers: [WorkRequestsController],
        providers: [WorkRequestsService],
    })
], WorkRequestsModule);
export { WorkRequestsModule };
//# sourceMappingURL=work-requests.module.js.map