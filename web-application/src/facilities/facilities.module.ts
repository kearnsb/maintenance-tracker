import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { FacilitiesService } from "./facilities.service.js";
import { FacilitiesController } from "./facilities.controller.js";
import { Facility } from "./facility.entity.js";

@Module({
  imports: [TypeOrmModule.forFeature([Facility])],
  controllers: [FacilitiesController],
  providers: [FacilitiesService],
})
export class FacilitiesModule {}
