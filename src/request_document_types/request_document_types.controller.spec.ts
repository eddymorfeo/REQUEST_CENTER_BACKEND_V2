import { Test, TestingModule } from '@nestjs/testing';
import { RequestDocumentTypesController } from './request_document_types.controller';
import { RequestDocumentTypesService } from './request_document_types.service';

describe('RequestDocumentTypesController', () => {
  let controller: RequestDocumentTypesController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [RequestDocumentTypesController],
      providers: [RequestDocumentTypesService],
    }).compile();

    controller = module.get<RequestDocumentTypesController>(RequestDocumentTypesController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
