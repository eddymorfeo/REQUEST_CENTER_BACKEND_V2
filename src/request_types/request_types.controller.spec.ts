import { Test, TestingModule } from '@nestjs/testing';
import { RequestTypesController } from './request_types.controller';
import { RequestTypesService } from './request_types.service';

describe('RequestTypesController', () => {
  let controller: RequestTypesController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [RequestTypesController],
      providers: [RequestTypesService],
    }).compile();

    controller = module.get<RequestTypesController>(RequestTypesController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
