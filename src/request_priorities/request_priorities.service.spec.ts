import { Test, TestingModule } from '@nestjs/testing';
import { RequestPrioritiesService } from './request_priorities.service';

describe('RequestPrioritiesService', () => {
  let service: RequestPrioritiesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [RequestPrioritiesService],
    }).compile();

    service = module.get<RequestPrioritiesService>(RequestPrioritiesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
