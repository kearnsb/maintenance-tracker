var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Type } from 'class-transformer';
import { IsDate, IsNumber, IsOptional, IsString } from 'class-validator';
import { MaintenanceStatus } from '@maintenance-tracker/shared-types';
export class CreateWorkRequestDto {
    facility_id;
    employee_id;
    status = MaintenanceStatus.OPEN;
    description;
    created_at;
    completed_at;
}
__decorate([
    IsNumber(),
    __metadata("design:type", Number)
], CreateWorkRequestDto.prototype, "facility_id", void 0);
__decorate([
    IsNumber(),
    __metadata("design:type", Number)
], CreateWorkRequestDto.prototype, "employee_id", void 0);
__decorate([
    IsString(),
    __metadata("design:type", String)
], CreateWorkRequestDto.prototype, "status", void 0);
__decorate([
    IsString(),
    __metadata("design:type", String)
], CreateWorkRequestDto.prototype, "description", void 0);
__decorate([
    IsOptional(),
    Type(() => Date),
    IsDate(),
    __metadata("design:type", Date)
], CreateWorkRequestDto.prototype, "created_at", void 0);
__decorate([
    IsOptional(),
    Type(() => Date),
    IsDate(),
    __metadata("design:type", Object)
], CreateWorkRequestDto.prototype, "completed_at", void 0);
//# sourceMappingURL=create-work-request.dto.js.map