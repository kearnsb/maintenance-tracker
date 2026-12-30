import { Module } from '@nestjs/common';
import { WorkRequestsService } from './work-requests.service.js';
import { WorkRequestsController } from './work-requests.controller.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { WorkRequest } from './entities/work-request.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([WorkRequest])],
  controllers: [WorkRequestsController],
  providers: [WorkRequestsService],
})
export class WorkRequestsModule {}
