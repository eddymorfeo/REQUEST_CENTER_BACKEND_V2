import { Test, TestingModule } from '@nestjs/testing';
import { RequestPrioritiesController } from './request_priorities.controller';
import { RequestPrioritiesService } from './request_priorities.service';

describe('RequestPrioritiesController', () => {
  let controller: RequestPrioritiesController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [RequestPrioritiesController],
      providers: [RequestPrioritiesService],
    }).compile();

    controller = module.get<RequestPrioritiesController>(RequestPrioritiesController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
