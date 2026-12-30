import { Test, TestingModule } from '@nestjs/testing';
import { WorkRequestsController } from './work-requests.controller.js';
import { WorkRequestsService } from './work-requests.service.js';

describe('WorkRequestsController', () => {
  let controller: WorkRequestsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [WorkRequestsController],
      providers: [WorkRequestsService],
    }).compile();

    controller = module.get<WorkRequestsController>(WorkRequestsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
