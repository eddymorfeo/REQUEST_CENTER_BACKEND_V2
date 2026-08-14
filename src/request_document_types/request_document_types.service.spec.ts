import { Test, TestingModule } from '@nestjs/testing';
import { RequestDocumentTypesService } from './request_document_types.service';

describe('RequestDocumentTypesService', () => {
  let service: RequestDocumentTypesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [RequestDocumentTypesService],
    }).compile();

    service = module.get<RequestDocumentTypesService>(RequestDocumentTypesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
